import React from 'react';
// Going up two levels to reach src/ then into assets/
import manufactureImg from '../../assets/About/manufacturing.png'; 
import { Award, TestTubeDiagonal } from 'lucide-react';

const ManufacturingProwess = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-20 w-full">
      <div className="max-w-full mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <h2 className="text-[40px] font-extrabold text-[#001f3f]">
            Manufacturing Prowess
          </h2>
          <p className="text-slate-700 leading-relaxed text-[22px] font-medium">
            Our facility combines state-of-the-art CNC technology with artisan 
            craftsmanship to deliver unparalleled results.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Large Left Block (Main Image) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-xl shadow-lg h-[800px]">
            <img 
              src={manufactureImg} 
              alt="Advanced CNC Facility" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            
            {/* Text content over image */}
            <div className="absolute bottom-0 left-0 p-10 text-white space-y-2">
              <h3 className="text-3xl font-bold">
                Advanced CNC Facility
              </h3>
              <p className="text-slate-200 text-lg">
                Equipped with 5-axis machining centers for intricate geometries.
              </p>
            </div>
          </div>

          {/* Right Column (Info Cards Stack) */}
          <div className="flex flex-col gap-8">
            
            {/* Top Card - ISO (Light) */}
            <div className="bg-slate-50 p-26 rounded-xl shadow border border-slate-100 flex flex-col space-y-5 relative overflow-hidden">
              <div className="text-[#8B4513]">
                <Award size={42} strokeWidth={1.5} />
              </div>
              <h4 className="text-2xl font-bold text-[#001f3f]">
                ISO 9001:2015
              </h4>
              <p className="text-slate-600 leading-relaxed font-medium">
                Globally certified quality management systems ensuring consistent output.
              </p>
              {/* Subtle bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#8B4513]"></div>
            </div>

            {/* Bottom Card - NABL (Dark) */}
            <div className="bg-[#001f3f] p-25 rounded-xl shadow-xl flex flex-col space-y-5 text-white">
              <div className="text-[#f97316]">
                <TestTubeDiagonal size={42} strokeWidth={1.5} />
              </div>
              <h4 className="text-2xl font-bold">
                NABL Accredited Lab
              </h4>
              <p className="text-slate-300 leading-relaxed font-medium">
                In-house testing for chemical composition and mechanical strength.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingProwess;