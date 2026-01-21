import { useState } from 'react'
import './App.css'
import Navbar from './Header/Navbar'
import HeroSection from './Header/HeroSection'
import Signin from './Main/Signin'
import Footer from './Footer/Footer'

function App() {

  return (
    <>
    <div>
      <Navbar />
      <HeroSection />
      <Signin />
      <Footer />
</div>
       
    </>
  )
}

export default App
