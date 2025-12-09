import React from 'react';
import {
	Box,
	Heading,
	Text,
	SimpleGrid,
	Image,
	Stack,
	Button,
	Flex,
	Badge,
	useColorModeValue,
} from '@chakra-ui/react';
// import preview from '../assets/preview2.jpeg';
import f1 from '../assets/f1.jpeg';
import f2 from '../assets/f2.jpeg';
import f3 from '../assets/f3.jpeg';
import f4 from '../assets/f4.jpeg';
import f5 from '../assets/f5.jpeg';
import f6 from '../assets/f6.jpeg';

const items = [
	{ src: f1, title: 'TaylorMade Burner' },
	{ src: f2, title: 'Cobra XL Speed' },
	{ src: f3, title: 'King Cobra' },
	{ src: f4, title: 'Cobra DS Adapt' },
	{ src: f5, title: 'Vintage Green' },
	{ src: f6, title: 'Ping 430' },
];

export default function FairwayWoods(){
	const headingColor = useColorModeValue('green.700', 'green.300');
	const cardBg = useColorModeValue('white', 'gray.800');

		return (
			<Box as="main" py={{ base: 4, md: 8 }}>
				<Box maxW="1200px" mx="auto">
			{/* Hero / preview */}
			<Box mb={6} borderRadius="md" overflow="hidden" boxShadow="sm">
				<Box position="relative" height={{ base: '220px', md: '360px' }} bg="gray.100">
					<Image src={f2} alt="fairway preview" objectFit="cover" width="100%" height="100%" />
					<Box position="absolute" inset={0} bgGradient="linear(to-b, rgba(0,0,0,0.25), rgba(0,0,0,0.45))" />
					<Box position="absolute" left={{ base: 4, md: 8 }} bottom={{ base: 4, md: 8 }} color="white">
						<Text fontSize={{ base: 'md', md: 'lg' }} fontWeight={600} textTransform="uppercase" letterSpacing="wide">Refine your search for fairway woods</Text>
						<Heading mt={2} size={{ base: 'md', md: 'lg' }} color="white">Fairway Woods</Heading>
					</Box>
				</Box>
			</Box>

			{/* Gallery row of 6 cards */}
			<Box mb={8}>
				<SimpleGrid columns={{ base: 2, sm: 3, md: 6 }} spacing={4}>
					{items.map((it, idx) => (
						<Box key={idx} bg={cardBg} borderRadius="md" overflow="hidden" boxShadow="xs" _hover={{ transform: 'translateY(-6px)', boxShadow: 'md' }} transition="all 0.18s ease">
							<Image src={it.src} alt={it.title} objectFit="cover" height="120px" width="100%" />
							<Box p={3}>
								<Flex justify="space-between" align="center">
									<Text fontSize="sm" fontWeight={600}>{it.title}</Text>
									<Badge colorScheme="green" fontSize="xs">Top</Badge>
								</Flex>
							</Box>
						</Box>
					))}
				</SimpleGrid>
			</Box>

			{/* Info / marketing section */}
			<Box mb={10}>
				<SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} alignItems="center">
					<Stack spacing={4}>
						<Heading size="md" color={headingColor}>Why choose fairway woods?</Heading>
						<Text color="gray.600">Fairway woods give you the best combination of distance and forgiveness from the fairway. Our curated selection focuses on performance models that help improve launch conditions and provide consistent ball speed across the face.</Text>
						<Text color="gray.600">Whether you want a forgiving 3-wood to hit off the deck or a compact head for control, our range covers modern face technologies and adjustable options to tune launch and spin.</Text>

						<Flex gap={3}>
							<Button colorScheme="green">View All Fairway Woods</Button>
							<Button variant="outline" colorScheme="green">Compare Models</Button>
						</Flex>
					</Stack>

					<Box borderRadius="md" overflow="hidden" boxShadow="sm">
						<Image src={f3} alt="fairway highlight" objectFit="cover" width="100%" height={{ base: '220px', md: '360px' }} />
					</Box>
				</SimpleGrid>
			</Box>

			{/* Extended content */}
			<Box mb={12}>
				<Heading size="sm" mb={3} color={headingColor}>Performance & Technology</Heading>
				<Text color="gray.600" mb={4}>Modern fairway woods are built with variable face thickness, multi-material construction, and optimized center of gravity to deliver higher launch and lower spin. We test each head across shaft options to ensure players of varying swing speeds can find a fitting combination.</Text>

				<SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
					<Box bg={cardBg} p={3} borderRadius="md" boxShadow="xs">
						<Image src={f4} alt="tech 1" objectFit="cover" height="140px" width="100%" mb={3} />
						<Text fontWeight={600}>Adjustable Hosel</Text>
						<Text fontSize="sm" color="gray.600">Fine tune loft and lie for trajectory control.</Text>
					</Box>
					<Box bg={cardBg} p={3} borderRadius="md" boxShadow="xs">
						<Image src={f5} alt="tech 2" objectFit="cover" height="140px" width="100%" mb={3} />
						<Text fontWeight={600}>Forgiving Face</Text>
						<Text fontSize="sm" color="gray.600">Higher MOI profiles for straighter shots.</Text>
					</Box>
					<Box bg={cardBg} p={3} borderRadius="md" boxShadow="xs">
						<Image src={f6} alt="tech 3" objectFit="cover" height="140px" width="100%" mb={3} />
						<Text fontWeight={600}>Optimized Weighting</Text>
						<Text fontSize="sm" color="gray.600">Rearward weighting to promote launch and stability.</Text>
					</Box>
				</SimpleGrid>
			</Box>
				</Box>
			</Box>
	);
}
