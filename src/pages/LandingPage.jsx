import React, { useEffect } from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import FeatureGallery from '../components/FeatureGallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const LandingPage = () => {

  useEffect(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }, []);


  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <FeatureGallery/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default LandingPage