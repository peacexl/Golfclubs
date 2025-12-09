import React, { useMemo, useState } from 'react';
import {
	Box,
	Grid,
	Heading,
	Text,
	Image,
	HStack,
	VStack,
	Button,
	IconButton,
	Divider,
	Stack,
	useColorModeValue,
} from '@chakra-ui/react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import bagImg from '../assets/bag.jpeg';
import woodImg from '../assets/wood.jpeg';
import puttersImg from '../assets/putters.jpeg';

export default function Checkout() {
	const bg = useColorModeValue('white', 'gray.800');
	const [cart, setCart] = useState([
		{ id: 'bag', name: 'Tour Stand Bag', price: 129.0, qty: 1, img: bagImg },
		{ id: 'wood', name: 'Fairway Wood', price: 199.0, qty: 1, img: woodImg },
		{ id: 'putter', name: 'Blade Putters', price: 179.0, qty: 1, img: puttersImg },
	]);

	const changeQty = (id, delta) => {
		setCart((c) =>
			c
				.map((it) => (it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it))
				.filter(Boolean)
		);
	};

	const removeItem = (id) => setCart((c) => c.filter((it) => it.id !== id));

	const subtotal = useMemo(() => cart.reduce((s, it) => s + it.price * it.qty, 0), [cart]);
	const shipping = subtotal > 300 ? 0 : 12.99;
	const tax = +(subtotal * 0.08).toFixed(2);
	const total = +(subtotal + shipping + tax).toFixed(2);

	return (
		<Box p={6} bg={bg} borderRadius="md" maxW="1200px" mx="auto">
			<Grid templateColumns={{ base: '1fr', md: '2fr 360px' }} gap={8}>
				{/* Left: cart items */}
				<VStack align="stretch" spacing={6}>
					<Heading size="lg">Your Cart</Heading>

					{cart.length === 0 ? (
						<Text>No items in your cart.</Text>
					) : (
						cart.map((item) => (
							<HStack
								key={item.id}
								spacing={4}
								alignItems="center"
								p={4}
								borderWidth={1}
								borderRadius="md"
							>
								<Image src={item.img} alt={item.name} boxSize="90px" objectFit="cover" borderRadius={6} />

								<Box flex="1">
									<Text fontWeight="bold">{item.name}</Text>
									<Text fontSize="sm" color="gray.500">Model details and brief description go here.</Text>
									<Text mt={2} fontWeight="semibold">${item.price.toFixed(2)}</Text>
								</Box>

								<HStack spacing={1}>
									<IconButton
										aria-label="Decrease quantity"
										icon={<FiMinus />}
										size="sm"
										onClick={() => changeQty(item.id, -1)}
									/>
									<Box px={3}>{item.qty}</Box>
									<IconButton
										aria-label="Increase quantity"
										icon={<FiPlus />}
										size="sm"
										onClick={() => changeQty(item.id, +1)}
									/>
									<IconButton
										aria-label="Remove item"
										icon={<FiTrash2 />}
										size="sm"
										variant="ghost"
										onClick={() => removeItem(item.id)}
									/>
								</HStack>
							</HStack>
						))
					)}

					<Divider />

					<Box>
						<Text as="span" fontWeight="bold">
							Need help?
						</Text>
						<Text mt={1} color="gray.600">
							Contact our support for order changes or custom requests.
						</Text>
					</Box>
				</VStack>

				{/* Right: order summary */}
				<Box p={6} borderWidth={1} borderRadius="md" h="fit-content">
					<Heading size="md" mb={4}>Order Summary</Heading>

					<Stack spacing={3}>
						<HStack justify="space-between">
							<Text>Subtotal</Text>
							<Text fontWeight="semibold">${subtotal.toFixed(2)}</Text>
						</HStack>
						<HStack justify="space-between">
							<Text>Shipping</Text>
							<Text fontWeight="semibold">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</Text>
						</HStack>
						<HStack justify="space-between">
							<Text>Tax</Text>
							<Text fontWeight="semibold">${tax.toFixed(2)}</Text>
						</HStack>

						<Divider />

						<HStack justify="space-between">
							<Text fontWeight="bold">Total</Text>
							<Text fontWeight="bold">${total.toFixed(2)}</Text>
						</HStack>
					</Stack>

					<Button mt={6} colorScheme="green" size="lg" w="full">
						Proceed to Checkout
					</Button>

					<Button variant="ghost" mt={3} w="full">
						Continue Shopping
					</Button>
				</Box>
			</Grid>
		</Box>
	);
}
