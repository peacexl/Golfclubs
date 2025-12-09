import React from 'react';
import { Box } from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Components/Header.jsx';
import BestSellers from './Components/BestSellers.jsx';
import FairwayWoods from './Components/FairwayWoods.jsx';
import OtherClubs from './Components/OtherClubs.jsx';
import SingleLength from './Components/SingleLength.jsx';
import Checkout from './Components/Checkout.jsx';
import Mission from './Components/Mission.jsx';
import Contact from './Components/Contact.jsx';
import SignIn from './Components/SignIn.jsx';
import Account from './Components/Account.jsx';
import Profile from './Components/Profile.jsx';
import GamePage from './Pages/GamePage.jsx';
import Footer from './Components/Footer.jsx';

function App() {
  return (
    <Router>
      <Box mx="4">
        <Box pt="1em"><Header /></Box>


        <Box mt={4}>
          <Routes>
            <Route path="/" element={<BestSellers />} />
            <Route path="/best-sellers" element={<BestSellers />} />
            <Route path="/fairway-woods" element={<FairwayWoods />} />
            <Route path="/other-clubs" element={<OtherClubs />} />
            <Route path="/single-length" element={<SingleLength />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/mission" element={<Mission />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/account" element={<Account />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/game" element={<GamePage />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </Router>
  );
}

export default App;