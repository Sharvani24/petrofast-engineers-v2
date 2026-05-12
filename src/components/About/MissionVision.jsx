import React from 'react';
import { Rocket, Eye } from 'lucide-react'; // Using lucide-react for the icons

const MissionVision = () => {
  return (
    <section className="bg-[#f8f9fa] py-20 px-6 md:px-20 w-full">
      <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Our Mission Card - White Background */}
        <div className="bg-white p-12 md:p-16 rounded-lg shadow-sm border-l-4 border-[#8B4513] flex flex-col items-start space-y-6">
          <div className="text-[#8B4513]">
            <Rocket size={50} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-extrabold text-[#001f3f]">
            Our Mission
          </h2>
          {/* Updated text to match image2 list style */}
          <ul className="text-slate-600 leading-relaxed text-lg font-medium list-disc ml-5 space-y-2">
            <li>Deliver superior fastening solutions</li>
            <li>Maintain the highest quality standards</li>
            <li>Build long-term customer relationships</li>
            <li>Continuously improve manufacturing processes</li>
          </ul>
        </div>

        {/* Our Vision Card - Dark Navy Background */}
        <div className="bg-[#001f3f] p-12 md:p-16 rounded-lg shadow-xl border-l-4 border-[#f97316] flex flex-col items-start space-y-6">
          <div className="text-[#f97316]">
            <Eye size={50} strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl font-extrabold text-white">
            Our Vision
          </h2>
          {/* Updated text to match image2 description */}
          <p className="text-slate-200 leading-relaxed text-lg font-medium">
            To become a globally trusted manufacturer of industrial fasteners known for quality, reliability, and innovation.
          </p>
        </div>

      </div>
    </section>
  );
};

export default MissionVision;