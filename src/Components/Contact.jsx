import React, { useState } from 'react';
import {
	Box,
	Heading,
	FormControl,
	FormLabel,
	Input,
	Textarea,
	Button,
	Text,
	useToast,
	useColorModeValue,
} from '@chakra-ui/react';

export default function Contact() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [message, setMessage] = useState('');
	const toast = useToast();
	const bg = useColorModeValue('white', 'gray.800');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !message.trim()) {
			toast({ title: 'Please fill all fields', status: 'warning', duration: 2500 });
			return;
		}

		// This is a mock submit — replace with real API call if/when available
		console.log('Contact message', { name, email, message });
		toast({ title: 'Message sent', description: 'We will get back to you shortly.', status: 'success', duration: 3000 });
		setName('');
		setEmail('');
		setMessage('');
	};

	return (
		<Box p={6} bg={bg} borderRadius="md" maxW="800px" mx="auto">
			<Heading size="lg">Contact Us</Heading>

			<Text mt={2} color="gray.600">Questions about products, orders, or fittings? Send us a message and we'll reply within 1–2 business days.</Text>

			<Box as="form" mt={4} onSubmit={handleSubmit}>
				<FormControl id="name" mb={3} isRequired>
					<FormLabel>Name</FormLabel>
					<Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
				</FormControl>

				<FormControl id="email" mb={3} isRequired>
					<FormLabel>Email</FormLabel>
					<Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" />
				</FormControl>

				<FormControl id="message" mb={3} isRequired>
					<FormLabel>Message</FormLabel>
					<Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" rows={6} />
				</FormControl>

				<Button type="submit" colorScheme="green">Send Message</Button>
			</Box>
		</Box>
	);
}
