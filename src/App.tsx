

import './App.css'

// import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Processing from './pages/Processing';
import Found from './pages/Found';
import NotFound from './pages/NotFound';
import Database from './pages/Database';
import Aftermail from './pages/Afteremail';
import EmailPage from './pages/Email';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/processing" element={<Processing />} />
        <Route path="/found" element={<Found />} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="/database" element={<Database />} />
        <Route path="/email" element={<EmailPage />} />
        <Route path="/afteremail" element={<Aftermail />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;