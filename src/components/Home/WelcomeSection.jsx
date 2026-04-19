import React from 'react';
import welcomeImage from '../../assets/Home/home1.png';

const WelcomeSection = () => {
  return (
    // Changed px-10 to px-4 and removed internal max-width constraints
    <section className="bg-[#F8F9FA] py-20 px-4 md:px-16 w-full">
      {/* Removed 'max-w-7xl' and 'mx-auto' to allow full-screen width */}
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20 w-full">
        
        {/* Left Side: Image with 25+ Badge */}
        <div className="relative w-full md:w-1/2">
          <img 
            src={welcomeImage} 
            alt="Factory Floor" 
            // FIX: Changed h-[1000px] to h-auto and removed object-cover to show the full image
            className="w-full h-auto rounded-lg shadow-xl" 
          />
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 space-y-8 pr-4 md:pr-10">
          <h2 className="text-4xl md:text-6xl font-extrabold text-[#A81F26] leading-tight">
            Welcome to Petrofast Engineers
          </h2>
          
          {/* Removed max-width from text container to let it span the space */}
          <div className="space-y-6 text-slate-700 text-lg md:text-xl leading-relaxed font-medium">
            <p>
              Petrofast Engineers is a leading fastener manufacturer and supplier 
              based in Vasai, Maharashtra, operating from a 5,000 sq. ft. facility 
              dedicated to the production and storage of fasteners. The company is 
              driven by a team of skilled professionals with specialized expertise in 
              fastener manufacturing.
            </p>
            <p>
              Our commitment goes beyond manufacturing; we engineer peace of mind 
              through rigorous testing, material excellence, and international compliance.
            </p>
          </div>

          {/* Features with Check Icons */}
          <div className="flex flex-wrap gap-40 pt-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#8B4513] text-white rounded-full h-8 w-8 flex items-center justify-center text-sm shadow-md">✔</span>
              <span className="font-bold text-slate-900 text-xl">ISO Certified</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-[#8B4513] text-white rounded-full h-8 w-8 flex items-center justify-center text-sm shadow-md">✔</span>
              <span className="font-bold text-slate-900 text-xl">Global Logistics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;