import { useState,useEffect } from 'react'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './component/Home'
import AOS from "aos";
import "aos/dist/aos.css";
import Features from './component/Features';
import About from './component/About'
import Pricing from './component/Pricing';
import Contact from './component/Contact';
import Navbar from './component/Navbar';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1200
    });
    AOS.refresh();
  }, []);
  return (
   <>
   
   <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/Features" element={<Features/>}></Route>
    <Route path="/About" element={<About/>}></Route>
    <Route path="/Pricing" element={<Pricing/>}></Route>
    <Route path="/Contact" element={<Contact/>}></Route>
   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
