import React from 'react';
import homeBg from '../../assets/Home/homebg.png';

const Hero = () => {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      {/* Background Image & Dark Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
        <img 
          src={homeBg} 
          alt="Industrial Machinery" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 px-10 md:px-20 max-w-5xl text-white">
        <div className="bg-[#944A00] text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-6 inline-block">
          Engineering Excellence
        </div>
        <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
          Decades of Engineering <br />
          <span className="text-orange-500">Excellence</span>
        </h1>
        <p className="text-lg text-gray-200 max-w-xl leading-relaxed font-medium">
          Since 1999, Petrofast Engineers has been at the forefront of high-precision 
          industrial fastening solutions, serving global giants with unwavering reliability.
        </p>
      </div>
    </section>
  );
};

export default Hero;