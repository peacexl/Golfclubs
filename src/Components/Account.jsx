import React from 'react';
import { Box, Heading, Text } from '@chakra-ui/react';
export default function Account(){
  const user = (()=>{ try{return JSON.parse(localStorage.getItem('user'))}catch{return null} })();
  return <Box p={6}><Heading size="md">Account</Heading><Text mt={2}>{user?user.email:'Not signed in'}</Text></Box>
}
