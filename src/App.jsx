import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'

function App() {
  return (
     <div className="min-h-screen bg-[#050812] text-white bg-gradient-to-br from-[#050812] via-[#080b18] to-[#0b1024]">
      <Navbar/>
      <Hero/>
      <AboutMe/>
      <Skills/>
    </div>
  )
}

export default App
