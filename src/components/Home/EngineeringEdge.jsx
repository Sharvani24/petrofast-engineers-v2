import React from 'react';
import { Factory, Microscope, Users } from 'lucide-react'; 

const EngineeringEdge = () => {
  const cards = [
    {
      title: "Manufacturing Facilities",
      icon: <Factory className="w-6 h-6 text-orange-600" />,
      content: (
        <>
          <div className="font-bold text-[#191C1D] mb-1">Advanced Manufacturing Infrastructure</div>
          <p className="mb-4">Our modern manufacturing facility is equipped with advanced machinery and precision tools to produce industrial fasteners with consistent quality and accuracy.</p>
          
          <div className="font-bold text-[#001f3f] mb-1">Facility Features</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>CNC Machines</li>
            <li>Thread Rolling Machines</li>
            <li>Heat Treatment Facility</li>
            <li>Surface Finishing Unit</li>
            <li>In-house Quality Inspection</li>
          </ul>
        </>
      )
    },
    {
      title: "Quality Assurance",
      icon: <Microscope className="w-6 h-6 text-orange-600" />,
      content: (
        <>
          <div className="font-bold text-[#191C1D] mb-1">Commitment to Quality</div>
          <p className="mb-4">Quality is the foundation of our manufacturing process. Every fastener undergoes stringent quality checks to ensure superior performance, dimensional accuracy, and compliance with international standards.</p>
          
          <div className="font-bold text-[#001f3f] mb-1">Standards We Follow</div>
          <p className="mb-4">• ASTM &nbsp; DIN &nbsp; ISO &nbsp; BS &nbsp; ANSI</p>
          
          <div className="font-bold text-[#001f3f] mb-1">Testing Facilities</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hardness Testing</li>
            <li>Tensile Strength Testing</li>
            <li>Dimensional Inspection</li>
            <li>Material Traceability</li>
            <li>Coating & Finish Inspection</li>
          </ul>
        </>
      )
    },
    {
      title: "Team Spirit & Ethics",
      icon: <Users className="w-6 h-6 text-orange-600" />,
      content: (
        <>
          <p className="mb-4">Petrofast Engineers promotes teamwork and ethical practices, ensuring continuous improvement and strong relationships with customers, suppliers, and employees.</p>
          <p>With a highly motivated team, we strive to provide a smooth and pleasant experience for all your fastener needs.</p>
        </>
      )
    }
  ];

  return (
    <section className="bg-[#F3F4F5] py-24 px-6 md:px-16 w-full">
      <div className="max-w-full mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-[50px] font-bold text-[#001f3f] mb-2">Engineering Edge</h2>
          {/* Changed w-25 to w-24 as 25 is not a standard Tailwind spacing class */}
          <div className="w-24 h-2 bg-[#944A00] mx-auto"></div>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div 
              key={index} 
              // FIX: Replaced p-35 with responsive padding (p-8 on mobile, larger on desktop)
              className="bg-[#E1E3E4] p-8 md:p-12 lg:p-16 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Icon Container */}
              <div className="bg-[#001f3f] w-12 h-12 rounded flex items-center justify-center mb-8 mx-auto">
                {card.icon}
              </div>
              
              <h3 className="text-[30px] font-bold text-[#001f3f] mb-6 text-center">
                {card.title}
              </h3>
              
              {/* Replaced <p> wrapper with <div> to allow internal HTML structure */}
              <div className="text-slate-600 leading-relaxed text-[18px] font-medium text-justify">
                {card.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringEdge;