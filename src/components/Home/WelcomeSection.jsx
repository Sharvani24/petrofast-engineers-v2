import React from 'react';
import welcomeImage from '../../assets/Home/home1.png';

const WelcomeSection = () => {
  // Array for the industries to keep the JSX clean
  const industries = [
    "Oil & Gas Industries",
    "Water treatment plants",
    "Petrochemical Plants",
    "Power Generation",
    "Construction & Infrastructure",
    "Marine & Offshore Projects",
    "Heavy Engineering Industries"
  ];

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
          <div className="space-y-6 text-[#18191F] text-lg md:text-xl leading-relaxed font-medium">
            <p>
              Petrofast Engineers is a leading manufacturer and supplier of high-performance industrial fasteners, delivering precision-engineered solutions for diverse industrial applications. With a commitment to quality, durability, and customer satisfaction, we manufacture fasteners that meet national and international standards. <br />
              Our products are widely used in:
            </p>

            {/* NEW: Industry List Added Here */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 pt-2">
              {industries.map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-[#001E40]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#944A00] shrink-0">
                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;