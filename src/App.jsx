import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
     <div className="min-h-screen bg-[#050812] text-white bg-gradient-to-br from-[#050812] via-[#080b18] to-[#0b1024]">
      <Navbar/>
      <Hero/>
      <AboutMe/>
      <Skills/>
      {/* <Projects/> */}
      <Services/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
