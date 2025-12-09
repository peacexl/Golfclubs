import React, { useState } from 'react';

import { Box, Heading, Button, FormControl, FormLabel, Input, VStack, HStack, RadioGroup, Radio, Text, useToast, useColorModeValue, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, useDisclosure, Badge, Checkbox } from '@chakra-ui/react';
export default function SignIn(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [playerType, setPlayerType] = useState('recreational');
  const [agree, setAgree] = useState(false);

  const [verification, setVerification] = useState({ method: null, code: null, sent: false });
  const [verified, setVerified] = useState({ email: false, phone: false });
  const [inputCode, setInputCode] = useState('');

  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const bg = useColorModeValue('white', 'gray.800');

  const sendCode = (method) => {
    // Basic validation before sending
    if (method === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: 'Enter a valid email before verification', status: 'warning', duration: 2500 });
      return;
    }
    if (method === 'phone' && !/^\+?[0-9\s-]{7,15}$/.test(phone)) {
      toast({ title: 'Enter a valid phone number before verification', status: 'warning', duration: 2500 });
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000)); // mock 6-digit code
    setVerification({ method, code, sent: true });
    setInputCode('');
    onOpen();
    toast({ title: `Verification code sent to your ${method}`, description: 'Use the 6-digit code to verify.', status: 'info', duration: 3000 });
    // In a real app, send `code` to backend for delivery via SMS/Email
    console.debug('Mock verification code:', code);
  };

  const confirmCode = () => {
    if (!verification.sent) return;
    if (inputCode === verification.code) {
      setVerified((v) => ({ ...v, [verification.method]: true }));
      toast({ title: `${verification.method} verified`, status: 'success', duration: 2500 });
      setVerification({ method: null, code: null, sent: false });
      setInputCode('');
      onClose();
    } else {
      toast({ title: 'Invalid code', status: 'error', duration: 2500 });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      toast({ title: 'Please fill all required fields', status: 'warning', duration: 2500 });
      return;
    }
    if (password.length < 6) {
      toast({ title: 'Password must be at least 6 characters', status: 'warning', duration: 2500 });
      return;
    }
    if (password !== confirm) {
      toast({ title: 'Passwords do not match', status: 'warning', duration: 2500 });
      return;
    }
    if (!agree) {
      toast({ title: 'Please accept terms to continue', status: 'warning', duration: 2500 });
      return;
    }

    // Verification is optional - allow sign in without confirming email/phone

    // Mock submit success
    const user = { name, email, phone, playerType };
    try {
      localStorage.setItem('user', JSON.stringify(user));
      // notify other components
      window.dispatchEvent(new Event('userChanged'));
    } catch (e) {
      console.warn('Could not persist user', e);
    }
    toast({ title: 'Signed in', description: `Welcome, ${name}! (${playerType})`, status: 'success', duration: 3000 });
    // reset form if desired
  };

  return (
    <Box p={6} bg={bg} borderRadius="md" maxW="720px" mx="auto">
      <Heading size="lg" mb={4}>Sign In</Heading>

      <Box as="form" onSubmit={handleSubmit}>
        <VStack spacing={4} align="stretch">
          <FormControl isRequired>
            <FormLabel>Full name</FormLabel>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Email</FormLabel>
            <HStack>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              <Button size="sm" onClick={() => sendCode('email')} colorScheme={verified.email ? 'green' : 'blue'}>
                {verified.email ? 'Verified' : 'Verify Email'}
              </Button>
            </HStack>
            {verified.email && <Text color="green.500" mt={1}>Email verified <Badge ml={2} colorScheme="green">Verified</Badge></Text>}
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Phone</FormLabel>
            <HStack>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1234567890" />
              <Button size="sm" onClick={() => sendCode('phone')} colorScheme={verified.phone ? 'green' : 'blue'}>
                {verified.phone ? 'Verified' : 'Verify Phone'}
              </Button>
            </HStack>
            {verified.phone && <Text color="green.500" mt={1}>Phone verified <Badge ml={2} colorScheme="green">Verified</Badge></Text>}
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Password</FormLabel>
            <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Create password" />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Confirm password</FormLabel>
            <Input value={confirm} onChange={(e) => setConfirm(e.target.value)} type="password" placeholder="Confirm password" />
          </FormControl>

          <FormControl>
            <FormLabel>Player type</FormLabel>
            <RadioGroup onChange={setPlayerType} value={playerType}>
              <HStack spacing={4}>
                <Radio value="pro">Pro</Radio>
                <Radio value="part-time">Part-time</Radio>
                <Radio value="recreational">Recreational / Other</Radio>
              </HStack>
            </RadioGroup>
          </FormControl>

          <FormControl>
            <Checkbox isChecked={agree} onChange={(e) => setAgree(e.target.checked)}>I agree to the terms and privacy policy</Checkbox>
          </FormControl>

          <HStack justify="space-between">
            <Button type="submit" colorScheme="green">Sign In</Button>
            <Button variant="ghost" onClick={() => {
              setName(''); setEmail(''); setPhone(''); setPassword(''); setConfirm(''); setPlayerType('recreational');
            }}>Clear</Button>
          </HStack>
        </VStack>
      </Box>

      {/* Verification modal */}
      <Modal isOpen={isOpen} onClose={() => { onClose(); setVerification({ method: null, code: null, sent: false }); }}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Verify {verification.method}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text mb={3}>Enter the 6-digit code sent to your {verification.method}.</Text>
            <Input value={inputCode} onChange={(e) => setInputCode(e.target.value)} placeholder="123456" maxLength={6} />
          </ModalBody>

          <ModalFooter>
            <Button mr={3} onClick={() => {
              // resend: generate new code and notify
              const code = String(Math.floor(100000 + Math.random() * 900000));
              setVerification((v) => ({ ...v, code, sent: true }));
              toast({ title: 'Code resent', status: 'info', duration: 2500 });
              console.debug('Resent mock code:', code);
            }}>Resend</Button>
            <Button colorScheme="green" onClick={confirmCode}>Confirm</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
