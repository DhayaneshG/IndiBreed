import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IndiBreed from './pages/IndiBreed';
import SpeciesGuide from './components/SpeciesGuide';
import BPAPage from './pages/BPAPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/bpa" element={<BPAPage />} />
        <Route path="/" element={<IndiBreed />} />
        <Route path="/species-guide/*" element={<SpeciesGuide />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
