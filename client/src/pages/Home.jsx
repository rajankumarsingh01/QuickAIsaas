import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Aitool from '../components/Aitool';
import Testimonial from '../components/Testimonials';
import Plan from '../components/Plan';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Aitool />
      <Testimonial />
      <Plan />
      <Footer/>
    </>
  );
};

export default Home;
