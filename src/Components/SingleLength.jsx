import React, { useEffect, useState } from 'react';
import {
	Box,
	Heading,
	Text,
	Grid,
	Button,
	Stack,
	useColorModeValue,
} from '@chakra-ui/react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import sl1 from '../assets/sl1.jpeg';
import sl2 from '../assets/sl2.jpeg';
import sl3 from '../assets/sl3.jpeg';
import sl4 from '../assets/sl4.jpeg';

const images = [sl1, sl2, sl3, sl4];
const MotionImg = motion('img');

export default function SingleLength() {
	const [index, setIndex] = useState(0);
	const [hover, setHover] = useState(false);
	const bg = useColorModeValue('white', 'gray.800');

	useEffect(() => {
		const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 4500);
		return () => clearInterval(t);
	}, []);

	return (
		<Box p={6} bg={bg} borderRadius="md" maxW="1200px" mx="auto">
			<Grid templateColumns={{ base: '1fr', md: '1fr 520px' }} gap={8} alignItems="start">
				<Heading size="lg" gridColumn={{ base: 1, md: 1 }}>
					Single Length Clubs
				</Heading>

				{/* Woods */}
				<Box gridColumn={{ base: 1, md: 1 }}>
					<Text as="span" fontWeight="bold">
						Woods
					</Text>
					<Text mt={2} color="gray.600">
						Single-length woods combine the distance and forgiveness of modern
						fairway woods with a consistent setup across the bag. Because the
						shaft length is standardized, players often find improved
						repeatability in swing mechanics. For many golfers a single-length
						3-wood alternative provides easier launch and predictable spin — a
						great option when control from the fairway matters.
					</Text>
				</Box>

				{/* Putters */}
				<Box gridColumn={{ base: 1, md: 1 }}>
					<Text as="span" fontWeight="bold">
						Putters
					</Text>
					<Text mt={2} color="gray.600">
						Putters deserve the most attention: alignment, feel and roll are
						everything. Single-length thinking applied to putting emphasizes a
						consistent stroke plane and posture. Our putter picks focus on
						soft-face options for better roll, counter-balanced heads for
						steadier hands, and a variety of toe-hang/face-balanced choices
						so you can match the putter to your natural arc. Spend time with
						head shape and sightlines — they matter more than a tiny change
						in length for most players.
					</Text>
				</Box>

				{/* Image: placed between putter and iron on mobile, on the right for md+ */}
				<Box
					gridColumn={{ base: 1, md: 2 }}
					position="relative"
					w="full"
					h={{ base: '260px', md: '420px' }}
					onMouseEnter={() => setHover(true)}
					onMouseLeave={() => setHover(false)}
				>
					<AnimatePresence mode="wait">
						<MotionImg
							key={index}
							src={images[index]}
							alt={`Single length image ${index + 1}`}
							style={{
								position: 'absolute',
								right: 0,
								top: 0,
								width: '100%',
								height: '100%',
								objectFit: 'cover',
								borderRadius: 8,
							}}
							initial={{ opacity: 0, x: 60, y: -60 }}
							animate={{ opacity: 1, x: 0, y: 0 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 2 }}
						/>
					</AnimatePresence>

					{/* chevrons (show on hover) */}
					<Box
						position="absolute"
						left={2}
						top="50%"
						transform="translateY(-50%)"
						zIndex={20}
						display={{ base: 'flex', md: hover ? 'flex' : 'none' }}
					>
						<Button
							onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
							size={{ base: 'md', md: 'sm' }}
							leftIcon={<FiChevronLeft />}
							variant="ghost"
							bg="whiteAlpha.600"
							aria-label="Previous image"
						/>
					</Box>

					<Box
						position="absolute"
						right={2}
						top="50%"
						transform="translateY(-50%)"
						zIndex={20}
						display={{ base: 'flex', md: hover ? 'flex' : 'none' }}
					>
						<Button
							onClick={() => setIndex((i) => (i + 1) % images.length)}
							size={{ base: 'md', md: 'sm' }}
							rightIcon={<FiChevronRight />}
							variant="ghost"
							bg="whiteAlpha.600"
							aria-label="Next image"
						/>
					</Box>

					{/* pager dots (bottom center) */}
					<Box
						position="absolute"
						bottom={3}
						left="50%"
						transform="translateX(-50%)"
						zIndex={30}
						display="flex"
						alignItems="center"
						gap={2}
					>
						{images.map((_, i) => (
							<Box
								key={i}
								w={{ base: 3, md: 2 }}
								h={{ base: 3, md: 2 }}
								borderRadius="full"
								bg={i === index ? 'green.400' : 'whiteAlpha.700'}
								cursor="pointer"
								onClick={() => setIndex(i)}
								aria-label={`Go to slide ${i + 1}`}
							/>
						))}
					</Box>
				</Box>

				{/* Irons */}
				<Box gridColumn={{ base: 1, md: 1 }}>
					<Text as="span" fontWeight="bold">
						Irons
					</Text>
					<Text mt={2} color="gray.600">
						Single-length irons simplify setup and make gapping easier to
						manage. Irons built to a single length put a premium on consistent
						loft progression and face technology to preserve distance
						dispersion. Players often notice more confidence over the ball and
						a reduced tendency to deloft — which can improve turf interaction
						and ball flight. Look for irons with forgiving sole geometry and
						clear loft gapping.
					</Text>
				</Box>

				{/* actions */}
				<Box gridColumn={{ base: 1, md: 1 }}>
					<Stack direction="row" spacing={4} mt={2}>
						<Button colorScheme="green">Explore SL Sets</Button>
						<Button variant="outline">Compare Models</Button>
					</Stack>
				</Box>
			</Grid>
		</Box>
	);
}
