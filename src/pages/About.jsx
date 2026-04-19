import React from 'react';
import homebg from '../assets/Home/homebg.png';
import AboutStory from '../components/About/AboutStory'; 
import MissionVision from '../components/About/MissionVision'; 
import ManufacturingProwess from '../components/About/ManufacturingProwess';
import EngineeringMindset from '../components/About/EngineeringMindset'; // New Import

const About = () => {
  return (
    <main className="w-full flex-grow relative overflow-hidden bg-white">
      {/* Hero Section */}
      <div className="relative w-full min-h-[85vh] flex items-center">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={homebg} 
            alt="Engineering Facility" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#001f3f]/60 backdrop-brightness-75"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full px-6 md:px-16 py-20">
          <div className="max-w-full mx-auto">
            {/* Top Badge */}
            <div className="inline-block bg-[#944A00] text-white text-xs font-bold px-3 py-1 uppercase tracking-widest mb-6">
              Engineering Excellence
            </div>

            {/* Main Heading */}
            <h1 className="text-white text-6xl md:text-8xl font-bold leading-tight mb-6">
              Decades of Engineering <br />
              <span className="text-[#f97316]">Excellence</span>
            </h1>

            {/* Description Paragraph */}
            <p className="text-slate-200 text-xl md:text-2xl max-w-3xl leading-relaxed font-medium">
              Since 1999, Petrofast Engineers has been at the forefront of high-precision industrial fastening solutions, serving global giants with unwavering reliability.
            </p>
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <AboutStory />

      {/* Mission & Vision Section */}
      <MissionVision />

      {/* Manufacturing Prowess Section */}
      <ManufacturingProwess /> 

      {/* The Engineering Mindset Section - Added here */}
      <EngineeringMindset />
    </main>
  );
};

export default About;