import React, { useEffect, useState } from 'react';
import { Box, Heading, Text, Button, VStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

export default function Profile(){
  const [user, setUser] = useState(()=>{ try{return JSON.parse(localStorage.getItem('user'))}catch{return null } });
  const navigate = useNavigate();

  useEffect(()=>{
    const onChange = ()=>{
      try {
        setUser(JSON.parse(localStorage.getItem('user')));
      } catch {
        // ignore parse errors
      }
    };
    window.addEventListener('userChanged', onChange);
    return ()=> window.removeEventListener('userChanged', onChange);
  },[]);

  return (
    <Box p={6}>
      <Heading size="md">Profile</Heading>
      {user ? (
        <VStack align="start" spacing={2} mt={3}>
          <Text fontWeight="bold">{user.name}</Text>
          <Text>{user.email}</Text>
          <Text>Phone: {user.phone}</Text>
          <Text>Player: {user.playerType}</Text>
          <Button colorScheme="green" onClick={()=>navigate('/game')}>Play Game</Button>
        </VStack>
      ) : (
        <Text mt={2}>No user signed in. Please sign in first.</Text>
      )}
    </Box>
  )
}
