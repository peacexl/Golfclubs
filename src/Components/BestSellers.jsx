import React from 'react';
import { Box, Heading, Text, Button, Stack, Grid, GridItem, Image, Badge, VStack } from '@chakra-ui/react';
import field from '../assets/field.jpeg';
import g1 from '../assets/golfs1.jpeg';
import g2 from '../assets/golfs2.jpeg';
import g3 from '../assets/golfs3.jpeg';
import g4 from '../assets/golfs4.jpeg';
import gb1 from '../assets/golfb1.jpeg';

const products = [
	{ title: 'I-DRIVE HYBRIDS', price: '$125.00', img: g1 },
	{ title: 'HEATER 9-7 TITANIUM', price: '$225.00', img: g2 },
	{ title: 'X888 TITANIUM DRIVER', price: '$325.00', img: g3 },
	{ title: 'HEATER F55 Titanium', price: '$125.00', img: g4 },
	{ title: 'Acer XDS Hybrid Irons', price: '$125.00', img: gb1 },
];

export default function BestSellers(){
		return (
			<Box p={{ base: 4, md: 6 }} display="flex" justifyContent="center">
				<Box w="100%" maxW="1200px">
					{/* hero (from previous Home) */}
					<Box borderRadius="xl" overflow="hidden" boxShadow="lg" mb={6} position="relative">
						<Box as="section" bgImage={`url(${field})`} bgSize="cover" bgPos="center" h={{ base: '320px', md: '480px' }}>
							<Box position="absolute" inset={0} bgGradient="linear(to-b, rgba(0,0,0,0.55), rgba(0,0,0,0.28))" />
							<Box position="absolute" inset={0} display="flex" alignItems="center" justifyContent="center" px={{ base: 4, md: 12 }}>
								<Box textAlign="center" color="white" maxW={{ base: '100%', md: '820px' }} px={{ base: 4, md: 8 }}>
									<Heading fontSize={{ base: 'lg', md: '3xl' }} fontWeight={700} mb={3}>We specialize in discounted custom made golf clubs</Heading>
									<Text fontSize={{ base: 'sm', md: 'md' }} mb={5} opacity={0.95} lineHeight={1.5}>Golf Clubs For Less has been in business since 1995 focusing on game improvement with quality clubs costing a fraction of the price of the big name brands. Our best sellers include high-end fairway woods and hybrids. Score lower and spend less!</Text>
									<Stack direction={{ base: 'column', sm: 'row' }} spacing={3} justify="center">
										<Button w={{ base: '100%', sm: 'auto' }} bgGradient="linear(to-r, green.500, green.400)" color="white" _hover={{ transform: 'translateY(-2px)', boxShadow: 'lg' }}>ONLINE CHECKOUT</Button>
										<Button w={{ base: '100%', sm: 'auto' }} bg="white" color="gray.700" _hover={{ bg: 'gray.100' }}>TRADITIONAL ORDER</Button>
									</Stack>
								</Box>
							</Box>
						</Box>
					</Box>

					{/* product strip */}
					<Box mb={4} display="flex" flexDirection={{ base: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" gap={3}>
						<Heading size="md">Our Best Selling Products</Heading>
						<Button size="sm" colorScheme="green" variant="outline" alignSelf={{ base: 'flex-start', md: 'auto' }}>VIEW ALL PRODUCTS</Button>
					</Box>

					<Grid templateColumns={{ base: 'repeat(2,1fr)', md: 'repeat(5, 1fr)' }} gap={4} mb={8}>
						{products.map((p, i) => (
							<GridItem key={i}>
								<Box bg="white" borderRadius="md" boxShadow="sm" overflow="hidden">
									<Box h="140px" bg="gray.50">
										<Image src={p.img} alt={p.title} objectFit="cover" w="100%" h="100%" />
									</Box>
									<VStack spacing={2} align="stretch" p={3}>
										<Text fontWeight={600} fontSize="sm">{p.title}</Text>
										<Text fontSize="xs" color="gray.600">High quality club — great feel and forgiveness.</Text>
										<Box display="flex" justifyContent="space-between" alignItems="center">
											<Text color="green.600" fontWeight={700}>{p.price}</Text>
											<Button size="sm" colorScheme="green" variant="ghost">+ CART</Button>
										</Box>
									</VStack>
								</Box>
							</GridItem>
						))}
					</Grid>

					{/* Other products section */}
					<Box mt={6} mb={8}>
						<Heading size="md" mb={3}>Other products</Heading>
						<Text mb={4} color="gray.600">High Limited Woods, and Single Length Hybrids with great loft and feel. Try our featured picks below.</Text>

						<Grid templateColumns={{ base: '1fr', sm: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }} gap={4}>
							{Array.from({ length: 8 }).map((_, idx) => {
								const p = products[idx % products.length];
								return (
									<Box key={idx} bg="white" borderRadius="md" boxShadow="sm" overflow="hidden">
										<Image src={p.img} alt={p.title} objectFit="cover" w="100%" h="120px" />
										<VStack spacing={1} align="stretch" p={3}>
											<Text fontWeight={600} fontSize="sm">{p.title}</Text>
											<Text fontSize="xs" color="gray.600">{p.price}</Text>
										</VStack>
									</Box>
								);
							})}
						</Grid>
					</Box>
				</Box>
			</Box>
		);
}
