import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import React from 'react'
import LandingPage from './pages/LandingPage'
import SecurityPage from './pages/SecurityPage'
import NetworkPage from './pages/NetworkPage'
import AboutUsPage from './pages/AboutUsPage'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/network" element={<NetworkPage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="/about" element={<AboutUsPage />} />
      </Routes>
    </>
  )
}

export default App