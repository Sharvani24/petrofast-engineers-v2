import React from 'react';
import { Factory, Microscope, Users } from 'lucide-react'; 

const EngineeringEdge = () => {
  const cards = [
    {
      title: "Manufacturing Facilities",
      icon: <Factory className="w-6 h-6 text-orange-600" />,
      content: "We offer comprehensive in-house facilities including metal cutting, threading, drilling, bending, pressing, tapping, and welding to ensure timely delivery for our regional clients. Our manufacturing covers a wide range of fasteners conforming to IS, BS, DIN, ASTM, ASME, and ANSI standards, using carbon steel, stainless steel, and other specialized alloys."
    },
    {
      title: "Our Commitment",
      icon: <Microscope className="w-6 h-6 text-orange-600" />,
      content: "Petrofast Engineers is an ISO 9001:2015 certified company committed to delivering quality products and excellent customer service. We maintain a robust quality assurance program that covers both procured materials and all items manufactured or processed in-house."
    },
    {
      title: "Team Spirit & Ethics",
      icon: <Users className="w-6 h-6 text-orange-600" />,
      content: "Petrofast Engineers promotes teamwork and ethical practices, ensuring continuous improvement and strong relationships with customers, suppliers, and employees. With a highly motivated team, we strive to provide a smooth and pleasant experience for all your fastener needs."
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
              <div className="bg-[#001f3f] w-12 h-12 rounded flex items-center justify-center mb-8">
                {card.icon}
              </div>
              
              <h3 className="text-[30px] font-bold text-[#001f3f] mb-6">
                {card.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed text-[18px] font-medium">
                {card.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringEdge;