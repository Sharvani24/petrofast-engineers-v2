import React from 'react';
import Hero from '../components/Home/Hero';
import WelcomeSection from '../components/Home/WelcomeSection';
import EngineeringEdge from '../components/Home/EngineeringEdge';
import PrecisionComponents from '../components/Home/PrecisionComponents';
import CertificationSection from '../components/Home/CertificationSection';
import ContactForm from '../components/Home/ContactForm'; // Added this import

const Home = () => {
  return (
    <main className="animate-in fade-in duration-700">
      <Hero />

      {/* Adding the Welcome Section here as per Image 2 */}
      <WelcomeSection />

      {/* Adding the Engineering Edge section below */}
      <EngineeringEdge />

      {/* Adding the Precision Components section below Engineering Edge */}
      <PrecisionComponents />

      {/* Adding the Certification Section below Precision Components */}
      <CertificationSection />

      {/* Adding the Technical Consultation / Contact Form section as per Image 2 */}
      <ContactForm />
      
    </main>
  );
};

export default Home;