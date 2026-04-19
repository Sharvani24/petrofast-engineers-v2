import React from 'react';
// Use ../../ to go up from src/components/About/ to src/ 
import mindset1 from '../../assets/About/mindset1.png';
import mindset2 from '../../assets/About/mindset2.png';
import mindset3 from '../../assets/About/mindset3.png';
import mindset4 from '../../assets/About/mindset4.png';

const EngineeringMindset = () => {
  const team = [
    { name: "Rajesh Mehra", title: "FOUNDER & MD", img: mindset1 },
    { name: "Ananya Singh", title: "HEAD OF QUALITY", img: mindset2 },
    { name: "Vikram Malhotra", title: "PRODUCTION LEAD", img: mindset3 },
    { name: "Sameer Khan", title: "R&D SPECIALIST", img: mindset4 }
  ];

  return (
    <section className="bg-[#e9ecef] py-24 px-6 md:px-20 w-full">
      <div className="max-w-full mx-auto text-center">
        <h2 className="text-[45px] font-bold text-[#001f3f] mb-4">The Engineering Mindset</h2>
        <p className="text-slate-700 max-w-2xl mx-auto mb-16 font-medium">
          Led by industry veterans and powered by a team of passionate engineers committed to solving the toughest fastening challenges.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {team.map((member, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="rounded-xl h-155 mb-7 overflow-hidden flex items-end justify-center">
                <img src={member.img} alt={member.name} className="h-[90%] object-contain" />
              </div>
              <h3 className="text-xl font-bold text-[#001f3f]">{member.name}</h3>
              <p className="text-[#8B4513] text-xs font-bold tracking-widest uppercase">{member.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringMindset;