import React from 'react';
import {
	Box,
	Grid,
	Heading,
	Text,
	Button,
	Image,
	useColorModeValue,
} from '@chakra-ui/react';
import fieldImg from '../assets/field.jpeg';

export default function Mission() {
	const bg = useColorModeValue('white', 'gray.800');

	return (
		<Box p={6} bg={bg} borderRadius="md" maxW="1100px" mx="auto">
			<Grid templateColumns={{ base: '1fr', md: '1fr 420px' }} gap={8} alignItems="center">
				<Box>
					<Heading size="lg">Our Mission</Heading>
					<Text mt={4} color="gray.600">
						We help golfers play better by making thoughtfully designed clubs and
						gear that prioritize feel, consistency and performance. From
						beginners finding confidence in their swing to experienced players
						chasing precision, our goal is to make great equipment accessible and
						understandable.
					</Text>

					<Text mt={3} color="gray.600">
						We believe in education, fit-first thinking, and durable gear built
						to last. We test every model on the course and in the lab, and we
						share honest, practical advice to help you pick the right tools for
						your game.
					</Text>

					<Button mt={4} colorScheme="green">Learn More</Button>
				</Box>

				<Box>
					<Image src={fieldImg} alt="Golf field" borderRadius={8} objectFit="cover" w="100%" h={{ base: '220px', md: '320px' }} />
				</Box>
			</Grid>
		</Box>
	);
}
