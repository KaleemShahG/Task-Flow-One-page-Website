import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import React from 'react';

export default function App() {
  React.useEffect(() => {
    AOS.init({ once: true, duration: 700 });
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <Footer />
      
    </div>
  );
}
