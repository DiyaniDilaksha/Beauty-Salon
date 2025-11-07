import React from 'react'
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';
import Gallery from '../components/Gallery';


const Home = () => {
  return (
   <>
   <Navbar/>
   <HeroSection/>
  <AboutSection/>
     {<Gallery/>}
   <ServicesSection/>

   <TestimonialsSection/>
   <BookingForm/>
   <Footer/>

   </>
  );
}

export default Home