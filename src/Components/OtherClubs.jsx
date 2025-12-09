import React from 'react';
import {
    Box,
    Heading,
    Text,
    Grid,
    Image,
    Stack,
    IconButton,
    Flex,
    useColorModeValue,
} from '@chakra-ui/react';
import { motion, useAnimation } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

import woodImg from '../assets/wood.jpeg';
import wedgeImg from '../assets/wedge.jpeg';
import puttersImg from '../assets/putters.jpeg';
import hybridsImg from '../assets/hybrids.jpeg';
import ironsImg from '../assets/irons.jpeg';
import techImg from '../assets/golfs6.jpeg';
import g1 from '../assets/golfs1.jpeg';
import g2 from '../assets/golfs2.jpeg';
import g3 from '../assets/golfs3.jpeg';
import g4 from '../assets/golfs4.jpeg';
import gb from '../assets/golfb1.jpeg';

const MotionImage = motion(Image);

const sections = [
    {
        id: 'woods',
        title: 'Woods',
        imgs: [woodImg, g1, g2],
        body:
            `Woods are designed for tee shots and long approaches. Modern woods blend aerodynamic shaping with lightweight materials to deliver higher ball speed and lower spin. Players choose woods based on forgiveness, head size and shaft options — from classic 3-woods to powerful 5-woods.`,
    },
    {
        id: 'wedges',
        title: 'Wedges',
        imgs: [wedgeImg, g2, g3],
        body:
            `Wedges provide control around the green. They come in multiple lofts (pitching, gap, sand, lob) and are built for precise spin and stopping power. The grind and bounce determine how the wedge interacts with turf and sand.`,
    },
    {
        id: 'putters',
        title: 'Putters',
        imgs: [puttersImg, gb, g1],
        body:
            `Putters are the most intimate club — feel and alignment matter most. Blade, mallet and high-MOI designs each have their pros: blades for feel, mallets for forgiveness and alignment aids. Materials and face inserts influence roll and feedback.`,
    },
    {
        id: 'hybrids',
        title: 'Hybrids',
        imgs: [hybridsImg, g3, g4],
        body:
            `Hybrids replace long irons for many golfers. Their shallow faces and low centers of gravity make them easier to launch from rough and tight lies. Hybrids are versatile from the tee, fairway, or even around the green.`,
    },
    {
        id: 'irons',
        title: 'Irons',
        imgs: [ironsImg, g4, g2],
        body:
            `Irons focus on precision and workability. From players' forged blades to cavity-back game-improvement irons, the choice depends on feel, forgiveness and desired ball flight. Shaft selection plays a huge role in performance.`,
    },
    {
        id: 'technology',
        title: 'Materials & Tech',
        imgs: [techImg, g4, g3],
        body:
            `From variable face thickness to multi-material construction, technology drives modern clubs. Designers tune CG, face flex and weight distribution to deliver launch, spin and stability.`,
    },
];

function ClubSection({ sec, index }) {
    const controls = useAnimation();
    const [i, setI] = React.useState(0);
    const delay = 0.5 * index; // stagger across sections
    const duration = 2 + index * 0.15; // slightly different durations

        React.useEffect(() => {
            let mounted = true;
            let timer = null;

            const runAnim = async () => {
                if (!mounted) return;
                // reset
                await controls.set({ opacity: 0, x: 60, y: -40, rotateY: 0 });
                // horizontal flips sequence (3 flips) while moving into place
                await controls.start({
                    rotateY: [0, 360, 720, 1080],
                    opacity: [0, 0.6, 1],
                    x: [60, 30, 0],
                    y: [-40, -20, 0],
                    transition: { duration, ease: 'easeInOut', delay },
                });
                // after flips, perform a short fade-from-top to settle
                await controls.start({
                    opacity: [0.9, 1],
                    y: [-20, 0],
                    transition: { duration: 0.6, ease: 'easeOut' },
                });

                // schedule next run exactly 7000ms after this run completes
                if (!mounted) return;
                timer = setTimeout(() => {
                    runAnim();
                }, 7000);
            };

            // initial
            runAnim();
            return () => {
                mounted = false;
                if (timer) clearTimeout(timer);
            };
        }, [controls, delay, duration]);

    const prev = () => setI((s) => (s - 1 + sec.imgs.length) % sec.imgs.length);
    const next = () => setI((s) => (s + 1) % sec.imgs.length);

    return (
        <Grid templateColumns={{ base: '1fr', md: '1fr 360px' }} gap={6} alignItems="center">
            <Box>
                <Text fontWeight={800} fontSize={{ base: 'lg', md: 'xl' }} mb={2}>
                    {sec.title}
                </Text>
                <Text color="gray.600">{sec.body}</Text>
            </Box>

                <Flex direction="column" align="center" justify="center" gap={2}>
                    <Box width="100%" maxW="360px" role="group" position="relative">
                        {/* Image with explicit size and hover-group for controls */}
                        <MotionImage
                            src={sec.imgs[i]}
                            alt={`${sec.title} ${i + 1}`}
                            borderRadius="md"
                            objectFit="contain"
                            width={{ base: '280px', md: '360px' }}
                            height={{ base: '200px', md: '240px' }}
                            initial={{ opacity: 0, x: 60, y: -40, rotateY: 0 }}
                            animate={controls}
                        />

                        {/* Left chevron - appears when container is hovered */}
                        <IconButton
                            aria-label="previous"
                            icon={<FiChevronLeft />}
                            size="sm"
                            onClick={prev}
                            position="absolute"
                            left={2}
                            top="50%"
                            transform="translateY(-50%)"
                            opacity={0}
                            pointerEvents="none"
                            bg="whiteAlpha.800"
                            _groupHover={{ opacity: 1, pointerEvents: 'auto' }}
                        />

                        {/* Right chevron - appears when container is hovered */}
                        <IconButton
                            aria-label="next"
                            icon={<FiChevronRight />}
                            size="sm"
                            onClick={next}
                            position="absolute"
                            right={2}
                            top="50%"
                            transform="translateY(-50%)"
                            opacity={0}
                            pointerEvents="none"
                            bg="whiteAlpha.800"
                            _groupHover={{ opacity: 1, pointerEvents: 'auto' }}
                        />
                    </Box>
                </Flex>
        </Grid>
    );
}

export default function OtherClubs() {
    const headingColor = useColorModeValue('green.700', 'green.300');

    return (
        <Box as="main" py={{ base: 6, md: 8 }}>
            <Box maxW="1200px" mx="auto" px={4}>
                <Heading size="lg" mb={4} color={headingColor}>
                    Other Clubs
                </Heading>

                <Text mb={6} color="gray.700">
                    Explore our curated guide to other clubs — everything from woods and wedges to putters,
                    hybrids and irons. Use the image controls to flip through variants and learn which club
                    suits your game.
                </Text>

                <Stack spacing={10}>
                    {sections.map((sec, idx) => (
                        <ClubSection key={sec.id} sec={sec} index={idx} />
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}

