import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import NavigationHub from './components/NavigationHub';
import Sectors from './components/Sectors';
import About from './components/About';
import Mentorships from './components/Mentorships';
import Lectures from './components/Lectures';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-primary bg-primary">
      <Navbar />
      <main>
        <Hero />
        <NavigationHub />
        <Sectors />
        <About />
        <Mentorships />
        <Lectures />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;