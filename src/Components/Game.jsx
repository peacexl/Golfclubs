import React, { useRef, useState, useEffect } from 'react';
import {
  Box,
  Heading,
  Select,
  Button,
  Text,
  HStack,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react';

// Simple 2D mini golf-ish mechanic (not physics-accurate) for demo/prototype
export default function Game({ onShotEnd, league: externalLeague, level: externalLevel }) {
  const arenaRef = useRef(null);
  const ballRef = useRef(null);
  const animRef = useRef(null);
  const [internalLeague, setInternalLeague] = useState('long'); // long or short
  const [internalLevel, setInternalLevel] = useState('beginner');
  const league = externalLeague ?? internalLeague;
  const level = externalLevel ?? internalLevel;
  const [power, setPower] = useState(0); // 0..100
  const [angle, setAngle] = useState(0); // radians; 0 = right
  const [isAiming, setIsAiming] = useState(false);
  const [ballPos, setBallPos] = useState({ x: 40, y: 120 });
  const [status, setStatus] = useState('ready');

  const bg = useColorModeValue('white', 'gray.800');

  // level multipliers - higher level harder (less forgiveness)
  const levelMultiplier = {
    beginner: 1.1,
    amateur: 1.0,
    solid: 0.9,
    pro: 0.8,
  };

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const pointerStart = (e) => {
    if (status === 'in-flight') return;
    setIsAiming(true);
    updateAim(e);
    // capture pointer for mobile
    if (arenaRef.current && e.pointerId) arenaRef.current.setPointerCapture?.(e.pointerId);
  };

  const pointerMove = (e) => {
    if (!isAiming) return;
    updateAim(e);
  };

  const pointerEnd = (e) => {
    if (!isAiming) return;
    setIsAiming(false);
    launchBall();
    if (arenaRef.current && e.pointerId) arenaRef.current.releasePointerCapture?.(e.pointerId);
  };

  const updateAim = (e) => {
    const rect = arenaRef.current.getBoundingClientRect();
    const cx = rect.left + 60; // club pivot x (near left)
    const cy = rect.top + rect.height / 2;
    const px = e.clientX ?? (e.touches && e.touches[0].clientX) ?? cx;
    const py = e.clientY ?? (e.touches && e.touches[0].clientY) ?? cy;
    const dx = px - cx;
    const dy = py - cy;
    const ang = Math.atan2(dy, dx);
    const dist = Math.min(220, Math.hypot(dx, dy));
    const p = Math.round((dist / 220) * 100);
    setAngle(ang);
    setPower(p);
  };

  const launchBall = () => {
    if (power < 6) {
      setStatus('tap stronger');
      setTimeout(() => setStatus('ready'), 1000);
      return;
    }
    setStatus('in-flight');

    // compute simplified velocity
    const Arena = arenaRef.current.getBoundingClientRect();
    const px = ballPos.x;
    const py = ballPos.y;
    // scale power to speed pixels/sec
    const baseSpeed = 6 + (power / 100) * 20; // 6..26
    const lvl = levelMultiplier[level] || 1;
    const speed = baseSpeed * lvl;
  let vx = Math.cos(angle) * speed;
  let vy = Math.sin(angle) * speed * 0.4; // reduce vertical travel for simplicity

  let x = px;
  let y = py;
  let t0 = null;

    let prevX = x;
    let stillFrames = 0;
    const step = (ts) => {
      if (!t0) t0 = ts;
      const dt = (ts - t0) / 16.666; // approx frames
      t0 = ts;
      // simple linear motion + gravity-ish drop
      x += vx * dt;
      y += vy * dt;
      // simulate downward pull
      vy += 0.15 * dt;
      // apply crude friction to horizontal velocity
      vx *= 0.998;

      // clamp to arena
      const maxX = Arena.width - 24;
      if (x >= maxX) {
        x = maxX;
        setBallPos({ x, y });
        setStatus('stopped');
        // compute result and report
        const dist = Math.max(0, Math.round(x - 40));
        const targ = league === 'long' ? 700 : 300;
        const points = Math.max(0, 100 - Math.round((Math.abs(dist - targ) / targ) * 100));
        if (typeof onShotEnd === 'function') onShotEnd({ distance: dist, points, league, level });
        cancelAnimationFrame(animRef.current);
        return;
      }

      setBallPos({ x, y });

      // detect near-stop: if x didn't change much for several frames
      if (Math.abs(x - prevX) < 0.25) stillFrames++; else stillFrames = 0;
      prevX = x;
      if (stillFrames > 30) {
        setStatus('stopped');
        const dist = Math.max(0, Math.round(x - 40));
        const targ = league === 'long' ? 700 : 300;
        const points = Math.max(0, 100 - Math.round((Math.abs(dist - targ) / targ) * 100));
        if (typeof onShotEnd === 'function') onShotEnd({ distance: dist, points, league, level });
        cancelAnimationFrame(animRef.current);
        return;
      }

      // continue animation
      animRef.current = requestAnimationFrame(step);
    };

    animRef.current = requestAnimationFrame(step);
  };

  const resetBall = () => {
    cancelAnimationFrame(animRef.current);
    setBallPos({ x: 40, y: 120 });
    setPower(0);
    setAngle(0);
    setStatus('ready');
  };

  // score calculation: distance reached
  const distance = Math.max(0, Math.round(ballPos.x - 40));

  return (
    <Box p={4} bg={bg} borderRadius="md">
      <Heading size="md" mb={3}>Play: {league === 'long' ? 'Long Range' : 'Short Range'} — {level.charAt(0).toUpperCase() + level.slice(1)}</Heading>

      <HStack spacing={4} mb={3}>
        {externalLeague ? null : (
          <Select value={internalLeague} onChange={(e) => setInternalLeague(e.target.value)} w="160px">
            <option value="long">Long Range League</option>
            <option value="short">Short Range League</option>
          </Select>
        )}

        {externalLevel ? null : (
          <Select value={internalLevel} onChange={(e) => setInternalLevel(e.target.value)} w="200px">
            <option value="beginner">Beginner</option>
            <option value="amateur">Amateur</option>
            <option value="solid">Solid</option>
            <option value="pro">Pro</option>
          </Select>
        )}

        <Button onClick={resetBall} colorScheme="green">Reset</Button>
      </HStack>

      <Box
        ref={arenaRef}
        position="relative"
        borderWidth={1}
        borderRadius="md"
        overflow="hidden"
        h="320px"
        bgGradient="linear(to-r, green.50, green.100)"
        onPointerDown={pointerStart}
        onPointerMove={pointerMove}
        onPointerUp={pointerEnd}
        onTouchStart={pointerStart}
        onTouchMove={pointerMove}
        onTouchEnd={pointerEnd}
      >
        {/* ground and target indicator */}
        <Box position="absolute" left={0} top={0} bottom={0} width="100%">
          <Box position="absolute" left={`${ballPos.x}px`} top={`${ballPos.y}px`} transform="translate(-50%, -50%)">
            <Box ref={ballRef} w="20px" h="20px" borderRadius="full" bg="black" boxShadow="sm" />
          </Box>
        </Box>

        {/* club visual (left) and aim indicator */}
        <Box position="absolute" left={24} top="50%" transform="translateY(-50%)">
          <Box w="80px" h="24px" bg="brown" borderRadius="md" />
        </Box>

        {/* power/angle overlay */}
        <VStack position="absolute" right={4} top={4} align="end">
          <Text fontSize="sm">Power: {power}%</Text>
          <Text fontSize="sm">Angle: {Math.round((angle * 180) / Math.PI)}°</Text>
          <Text fontSize="sm">Distance: {distance}px</Text>
          <Text fontSize="sm">Status: {status}</Text>
        </VStack>

        {/* target marker */}
        <Box position="absolute" right={6} top="50%" transform="translateY(-50%)">
          <Text fontSize="xs">Target</Text>
          <Box w="6px" h="60px" bg="red.300" borderRadius="md" />
        </Box>
      </Box>

      <Text mt={3} fontSize="sm">Tip: click/touch and drag on the field to aim and set power; release to tip the ball.</Text>
    </Box>
  );
}
