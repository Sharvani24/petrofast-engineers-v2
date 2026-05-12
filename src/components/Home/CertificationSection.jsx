import React from 'react';
import standardsImg from "../../assets/Home/component4.png"; 

const CertificationSection = () => {
  const specs = [
    { label: "Standard", value: "ASTM A193 B7" },
    { label: "Compliance", value: "ISO 9001:2015" },
    { label: "Process", value: "NABL Accredited Lab" }
  ];

  return (
    // Navy background and full-screen layout
    <section className="bg-[#001f3f] py-24 px-10 md:px-20 w-full text-white">
      <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Content and Spec Boxes (Spans 7 columns) */}
        <div className="md:col-span-7 space-y-10 flex flex-col items-center md:items-start text-center md:text-left">
          {/* Main Title - Updated to "Certifications" and centered alignment match */}
          <h2 className="text-5xl font-extrabold leading-tight w-full">
            Certifications
          </h2>
          
          {/* Description - Updated text to match image2 */}
          <p className="text-[#799DD6] leading-relaxed text-lg max-w-2xl font-medium">
            We adhere to internationally recognized quality standards and 
            maintain strict compliance throughout our production process.
          </p>

          {/* Special Spec Boxes Grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-4 max-w-xl">
            {specs.map((spec, index) => (
              <div 
                key={index} 
                className="bg-[#002B5B] p-6 rounded-lg shadow-inner border border-slate-700/50 flex flex-col items-start transition-all hover:border-orange-500 hover:scale-105"
              >
                {/* Brown accent label */}
                <span className="text-[#FC8F34] text-[16px] font-bold uppercase tracking-[0.2em] mb-2">
                  {spec.label}
                </span>
                {/* White bold value */}
                <span className="text-xl font-bold text-white tracking-tight">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Image with Blueprint Border (Spans 5 columns) */}
        <div className="md:col-span-5 relative">
          {/* Overlapping blueprint graphic for effect (optional, adds depth) */}
          <div className="absolute -top-10 -left-10 w-20 h-20 text-[#1A3D69]/50 z-0">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" />
            </svg>
          </div>
          
          {/* Main Image with decorative border */}
          <div className="relative z-10 p-2 bg-[#1A3D69] rounded-xl shadow-2xl">
            <img 
              src={standardsImg} 
              alt="Fastener standard illustration" 
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default CertificationSection;