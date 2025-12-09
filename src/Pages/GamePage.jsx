import React, { useState, useEffect } from 'react';
import { Box, Heading, Text, VStack, Button, Table, Thead, Tbody, Tr, Th, Td, Select, HStack } from '@chakra-ui/react';
import Game from '../Components/Game';

const leaderboardKey = (league, level) => `golf_leaderboard_${league}_${level}`;

export default function GamePage(){
  const [league, setLeague] = useState('long');
  const [level, setLevel] = useState('beginner');
  const [leaderboard, setLeaderboard] = useState([]);
  const [lastResult, setLastResult] = useState(null);

  useEffect(()=>{
    loadBoard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [league, level]);

  function loadBoard(){
    const key = leaderboardKey(league, level);
    try{
      const raw = localStorage.getItem(key);
      if(raw) setLeaderboard(JSON.parse(raw)); else setLeaderboard([]);
    }catch{ setLeaderboard([]); }
  }

  function saveResult({ distance, points, league: shotLeague, level: shotLevel }){
    let user = null;
    try {
      user = JSON.parse(localStorage.getItem('user'));
    } catch {
      user = null;
    }
    const name = user?.name || 'Guest';
    const key = leaderboardKey(shotLeague, shotLevel);
    const entry = { name, distance, points, date: new Date().toISOString() };
    try{
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      list.push(entry);
      // sort by points desc
      list.sort((a,b)=>b.points - a.points);
      const top = list.slice(0, 50);
      localStorage.setItem(key, JSON.stringify(top));
      // if shot matches current filters, reload
      if(shotLeague === league && shotLevel === level) setLeaderboard(top);
      setLastResult(entry);
    }catch(e){ console.warn('Could not save result', e); }
  }

  function clearBoard(){
    const key = leaderboardKey(league, level);
    localStorage.removeItem(key);
    setLeaderboard([]);
  }

  return (
    <Box p={6}>
      <Heading mb={4}>Play Golf</Heading>
      <VStack align="start" spacing={4}>
        <HStack spacing={4} w="100%">
          <Select value={league} onChange={(e)=>setLeague(e.target.value)} w="180px">
            <option value="long">Long Range</option>
            <option value="short">Short Range</option>
          </Select>
          <Select value={level} onChange={(e)=>setLevel(e.target.value)} w="180px">
            <option value="beginner">Beginner</option>
            <option value="amateur">Amateur</option>
            <option value="solid">Solid</option>
            <option value="pro">Pro</option>
          </Select>
          <Button size="sm" variant="outline" onClick={loadBoard}>Refresh leaderboard</Button>
        </HStack>

        <Box w="100%">
          <Game onShotEnd={(r)=>{ saveResult(r); }} />
        </Box>

        {lastResult && (
          <Box>
            <Text fontWeight="bold">Last shot: {lastResult.points} pts — {lastResult.distance}px</Text>
            <Text fontSize="sm">Recorded for {lastResult.name} at {new Date(lastResult.date).toLocaleString()}</Text>
          </Box>
        )}

        <Box w="100%">
          <Heading size="sm" mb={2}>Leaderboard ({league} / {level})</Heading>
          <Button size="sm" variant="ghost" onClick={clearBoard}>Clear leaderboard</Button>
          <Table size="sm" mt={2}>
            <Thead>
              <Tr><Th>Rank</Th><Th>Name</Th><Th>Points</Th><Th>Distance</Th><Th>When</Th></Tr>
            </Thead>
            <Tbody>
              {leaderboard.map((row, idx)=>(
                <Tr key={idx}><Td>{idx+1}</Td><Td>{row.name}</Td><Td>{row.points}</Td><Td>{row.distance}px</Td><Td>{new Date(row.date).toLocaleString()}</Td></Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      </VStack>
    </Box>
  );
}
