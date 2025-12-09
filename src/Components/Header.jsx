import React from "react";
import {
    Box, Flex, HStack, IconButton, Button, Link, Image, Badge, Avatar,
    Menu, MenuButton, MenuList, MenuItem, MenuDivider, useDisclosure,
    Drawer, DrawerOverlay, DrawerContent, DrawerHeader, DrawerBody, VStack, Input, Text
} from "@chakra-ui/react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { IoSearchSharp } from "react-icons/io5";
import { IoMdCart } from "react-icons/io";
import logo from "../assets/logos.jpeg";
import coach from "../assets/coach.jpeg";

const navItems = [
    { label: "Best Sellers", path: "/best-sellers" },
    { label: "Fairway Woods", path: "/fairway-woods" },
    { label: "Other Clubs", path: "/other-clubs" },
    { label: "Single Length", path: "/single-length" },
    { label: "Online Checkout", path: "/checkout" },
    { label: "Our Mission", path: "/mission" },
    { label: "Contact", path: "/contact" },
];

const Header = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [selected, setSelected] = React.useState("Home");
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = React.useState(() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } });
    const [bodyVisible, setBodyVisible] = React.useState(false);
    const [contentVisible, setContentVisible] = React.useState(false);
    const [showHeader, setShowHeader] = React.useState(true);
    const lastY = React.useRef(0);

    React.useEffect(() => {
        let ticking = false;
        const onScroll = () => {
            const current = window.scrollY;
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    if (current > lastY.current && current > 100) {
                        setShowHeader(false);
                    } else {
                        setShowHeader(true);
                    }
                    lastY.current = current;
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    React.useEffect(() => {
        const onStorage = (e) => { if (e.key === 'user') setUser(e.newValue ? JSON.parse(e.newValue) : null); };
        const onUserChanged = () => setUser(() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } });
        window.addEventListener('storage', onStorage);
        window.addEventListener('userChanged', onUserChanged);
        return () => { window.removeEventListener('storage', onStorage); window.removeEventListener('userChanged', onUserChanged); };
    }, []);

    const glow = "0 0 12px rgba(16,185,129,0.9)";
    const currentTitle = React.useMemo(() => {
        const match = navItems.find(n => n.path === location.pathname);
        return match ? match.label : (location.pathname === "/" ? "Home" : selected);
    }, [location.pathname, selected]);

    const handleLogout = () => { localStorage.removeItem('user'); setUser(null); window.dispatchEvent(new Event('userChanged')); navigate('/'); };
    const openDrawer = () => { setBodyVisible(false); setContentVisible(false); onOpen(); };

    return (
        <Box as="header" w="100%" bg="white" color="black" boxShadow="sm" overflowX="hidden"
             position="sticky" top="0" zIndex="999" style={{ transform: showHeader ? 'translateY(0)' : 'translateY(-120%)', transition: 'transform 220ms ease' }}>
            <Flex align="center" justify="space-between" maxW="1200px" mx="auto" px={{ base: 2, md: 4 }} py={3}>
                <Flex align="center" gap={3} minW="120px">
                    <IconButton display={{ base: "inline-flex", md: "none" }} aria-label="Open menu" icon={<FiMenu />} variant="ghost" onClick={openDrawer} />
                    <Link as={RouterLink} to="/" display={{ base: "none", md: "flex" }} alignItems="center">
                        <Image src={logo} alt="logo" boxSize={{ base: "36px", md: "44px" }} objectFit="cover" borderRadius="4xl" />
                    </Link>
                </Flex>

                        <HStack as="nav" spacing={4} flex={1} justify="center" display={{ base: "none", md: "flex" }}>
                            {navItems.map(item => (
                                <Link key={item.path} as={RouterLink} to={item.path} onClick={() => setSelected(item.label)} px={3} py={1} borderRadius="md" color="black" boxShadow="md" _hover={{ textDecoration: "none", boxShadow: glow }}>
                                    <Text fontWeight={500} fontSize="sm">{item.label}</Text>
                                </Link>
                            ))}
                        </HStack>

                        {/* Mobile title (shown instead of nav on small screens) */}
                        <Box flex={1} display={{ base: "flex", md: "none" }} justifyContent="center" alignItems="center">
                            <Text fontWeight={600} fontSize="md" ml="-3em">{currentTitle} </Text>
                        </Box>

                <HStack spacing={3}>
                    <Button variant="ghost" leftIcon={<IoSearchSharp />} aria-label="Search" display="inline-flex">
                        <Box display={{ base: "none", sm: "inline" }} as="span" fontWeight={500}>Search</Box>
                    </Button>

                    <Box position="relative">
                        <IconButton aria-label="Cart" icon={<IoMdCart />} variant="ghost" onClick={() => navigate('/checkout')} />
                        <Badge position="absolute" top="-1" right="-1" bg="red.400" color="white" borderRadius="full" fontSize="xs">3</Badge>
                    </Box>

                    {user ? (
                        <Menu>
                            <MenuButton as={Button} variant="ghost" p={0} minW={0}><Avatar name={user.name || user.email} size="sm" /></MenuButton>
                            <MenuList>
                                <MenuItem as={RouterLink} to="/account">Dashboard</MenuItem>
                                <MenuItem as={RouterLink} to="/profile">Profile</MenuItem>
                                <MenuDivider />
                                <MenuItem onClick={handleLogout}>Logout</MenuItem>
                            </MenuList>
                        </Menu>
                    ) : (
                        <Button colorScheme="yellow" size="sm" as={RouterLink} to="/signin">Sign In</Button>
                    )}
                </HStack>
            </Flex>

            <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                <DrawerOverlay />
                {/* Slide in the drawer content first; when complete, reveal body then contents */}
                <DrawerContent as={motion.div}
                    initial={{ x: '-100%' }}
                    animate={isOpen ? { x: 0 } : { x: '-100%' }}
                    transition={{ duration: 1.5 }}
                    onAnimationComplete={() => { if (isOpen) setBodyVisible(true); else { setBodyVisible(false); setContentVisible(false); } }}
                    backgroundImage={`linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${coach})`}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    color="white"
                    pos="fixed"
                    left="0"
                    top="0"
                    height="100vh"
                    width={{ base: '80vw', md: '360px' }}
                >
                    <DrawerHeader display="flex" alignItems="center" justifyContent="space-between" borderBottomColor="rgba(255,255,255,0.08)" borderBottomWidth="1px">
                        <Flex align="center" gap={3}>
                          <Image src={logo} alt="logo" boxSize="36px" objectFit="cover" borderRadius="md" />
                          <Text fontWeight={600} color="white">{currentTitle}</Text>
                        </Flex>
                        <IconButton aria-label="Close menu" icon={<FiX />} onClick={onClose} variant="ghost" color="white" />
                    </DrawerHeader>

                    <DrawerBody>
                        <motion.div initial={{ opacity: 0, x: -20, y: -20 }} animate={bodyVisible ? { opacity: 1, x: 0, y: 0 } : {}} transition={{ duration: 0.6 }} onAnimationComplete={() => { if (bodyVisible) setTimeout(() => setContentVisible(true), 510); }}>
                            <VStack align="stretch" spacing={4}>
                                <HStack>
                                    <Input placeholder="Search products" bg="rgba(255,255,255,0.08)" color="white" _placeholder={{ color: 'rgba(255,255,255,0.7)' }} />
                                    <IconButton aria-label="Cart" icon={<IoMdCart />} colorScheme="whiteAlpha" onClick={() => { onClose(); navigate('/checkout'); }} />
                                </HStack>

                                {navItems.map((item, idx) => (
                                    <motion.div key={item.path} initial={{ opacity: 0, y: -8 }} animate={contentVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.35, delay: idx * 0.06 }}>
                                        <Button
                                            key={item.path}
                                            as={RouterLink}
                                            to={item.path}
                                            variant="ghost"
                                            justifyContent="flex-start"
                                            onClick={() => { setSelected(item.label); onClose(); }}
                                            bg={selected === item.label ? 'rgba(255,255,255,0.08)' : 'transparent'}
                                            color="white"
                                        >
                                            {item.label}
                                        </Button>
                                    </motion.div>
                                ))}
                            </VStack>
                        </motion.div>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </Box>
    );
};

export default Header;
