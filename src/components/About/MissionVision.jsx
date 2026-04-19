import React from 'react';
import { Rocket, Eye } from 'lucide-react'; // Using lucide-react for the icons

const MissionVision = () => {
  return (
    <section className="bg-[#f8f9fa] py-20 px-6 md:px-20 w-full">
      <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Our Mission Card - White Background */}
        <div className="bg-white p-25 rounded-lg shadow-sm border-l-4 border-[#8B4513] flex flex-col items-start space-y-6">
          <div className="text-[#8B4513]">
            <Rocket size={50} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-extrabold text-[#001f3f]">
            Our Mission
          </h2>
          <p className="text-slate-600 leading-relaxed text-lg font-medium">
            To empower global engineering sectors by providing mission-critical 
            fastening solutions that guarantee safety, durability, and performance. 
            We strive to innovate continuously, ensuring our clients receive 
            cutting-edge components that exceed expectations.
          </p>
        </div>

        {/* Our Vision Card - Dark Navy Background */}
        <div className="bg-[#001f3f] p-12 rounded-lg shadow-xl border-l-4 border-[#f97316] flex flex-col items-start space-y-6">
          <div className="text-[#f97316]">
            <Eye size={50} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Our Vision
          </h2>
          <p className="text-slate-200 leading-relaxed text-lg font-medium">
            To be the global benchmark in high-end industrial engineering. We 
            envision a future where every critical infrastructure project worldwide 
            relies on the precision and integrity of Petrofast components, setting 
            a new standard for industrial reliability.
          </p>
        </div>

      </div>
    </section>
  );
};

export default MissionVision;