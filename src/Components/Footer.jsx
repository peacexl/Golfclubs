import React from 'react';
import { Box, Flex, Stack, Link, Text, Image, SimpleGrid, IconButton } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import logo from '../assets/logos.jpeg';

export default function Footer(){
  return (
    <Box as="footer" bg="green.50" mt={8} py={{ base: 6, md: 10 }}>
      <Box maxW="1200px" mx="auto" px={{ base: 4, md: 6 }}>
        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="flex-start" gap={6}>
          <Box maxW={{ base: '100%', md: '320px' }}>
            <Flex align="center" gap={3} mb={3}>
              <Image src={logo} alt="logo" boxSize="40px" objectFit="cover" borderRadius="md" />
              <Text fontWeight={700} color="green.800">Golf Clubs For Less</Text>
            </Flex>
            <Text fontSize="sm" color="gray.600">Quality clubs at a fraction of the price. Fast shipping and friendly support.</Text>
            <Flex mt={4} gap={2} display={{ base: 'none', md: 'flex' }}>
              <IconButton as="a" href="#" aria-label="facebook" icon={<FaFacebookF />} size="sm" />
              <IconButton as="a" href="#" aria-label="twitter" icon={<FaTwitter />} size="sm" />
              <IconButton as="a" href="#" aria-label="instagram" icon={<FaInstagram />} size="sm" />
            </Flex>
          </Box>

          {/* Desktop / wide layout */}
          <SimpleGrid display={{ base: 'none', md: 'grid' }} columns={{ md: 4 }} spacing={4} flex={1}>
            <Stack spacing={2} align="flex-start">
              <Text fontWeight={700} color="green.700">Shop</Text>
              <Link as={RouterLink} to="/best-sellers">Best Sellers</Link>
              <Link as={RouterLink} to="/fairway-woods">Fairway Woods</Link>
              <Link as={RouterLink} to="/other-clubs">Other Clubs</Link>
            </Stack>

            <Stack spacing={2} align="flex-start">
              <Text fontWeight={700} color="green.700">Company</Text>
              <Link as={RouterLink} to="/mission">Our Mission</Link>
              <Link as={RouterLink} to="/contact">Contact</Link>
              <Link as={RouterLink} to="/checkout">Checkout</Link>
            </Stack>

            <Stack spacing={2} align="flex-start">
              <Text fontWeight={700} color="green.700">Account</Text>
              <Link as={RouterLink} to="/signin">Sign In</Link>
              <Link as={RouterLink} to="/account">Dashboard</Link>
            </Stack>

            <Stack spacing={2} align="flex-start">
              <Text fontWeight={700} color="green.700">Help</Text>
              <Link href="#">Shipping</Link>
              <Link href="#">Returns</Link>
              <Link href="#">FAQ</Link>
            </Stack>
          </SimpleGrid>

          {/* Mobile layout: two columns, nav grouped to left and right for a sleeker centered look */}
          <Flex display={{ base: 'flex', md: 'none' }} w="100%" justify="space-between">
            <Stack spacing={4} flex={1} pr={2}>
              <Stack spacing={2} align="center">
                <Text fontWeight={700} color="green.700" textAlign="center">Shop</Text>
                <Link as={RouterLink} to="/best-sellers" textAlign="center">Best Sellers</Link>
                <Link as={RouterLink} to="/fairway-woods" textAlign="center">Fairway Woods</Link>
                <Link as={RouterLink} to="/other-clubs" textAlign="center">Other Clubs</Link>
              </Stack>

              <Stack spacing={2} align="center">
                <Text fontWeight={700} color="green.700" textAlign="center">Account</Text>
                <Link as={RouterLink} to="/signin" textAlign="center">Sign In</Link>
                <Link as={RouterLink} to="/account" textAlign="center">Dashboard</Link>
              </Stack>
            </Stack>

            <Stack spacing={4} flex={1} pl={2}>
              <Stack spacing={2} align="center">
                <Text fontWeight={700} color="green.700" textAlign="center">Company</Text>
                <Link as={RouterLink} to="/mission" textAlign="center">Our Mission</Link>
                <Link as={RouterLink} to="/contact" textAlign="center">Contact</Link>
                <Link as={RouterLink} to="/checkout" textAlign="center">Checkout</Link>
              </Stack>

              <Stack spacing={2} align="center">
                <Text fontWeight={700} color="green.700" textAlign="center">Help</Text>
                <Link href="#" textAlign="center">Shipping</Link>
                <Link href="#" textAlign="center">Returns</Link>
                <Link href="#" textAlign="center">FAQ</Link>
              </Stack>
            </Stack>
          </Flex>
        </Flex>

        {/* Social icons for mobile placed under nav and above copyright */}
        <Flex display={{ base: 'flex', md: 'none' }} justify="center" mt={6} gap={3}>
          <IconButton as="a" href="#" aria-label="facebook" icon={<FaFacebookF />} size="sm" />
          <IconButton as="a" href="#" aria-label="twitter" icon={<FaTwitter />} size="sm" />
          <IconButton as="a" href="#" aria-label="instagram" icon={<FaInstagram />} size="sm" />
        </Flex>

        <Flex mt={6} pt={4} borderTop="1px" borderColor="gray.200" justify="space-between" align="center" direction={{ base: 'column', md: 'row' }} gap={3}>
          <Text fontSize="sm">© {new Date().getFullYear()} Golf Clubs For Less — All rights reserved</Text>
          <Flex gap={4}>
            <Link as={RouterLink} to="/terms" fontSize="sm">Terms</Link>
            <Link as={RouterLink} to="/privacy" fontSize="sm">Privacy</Link>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}
