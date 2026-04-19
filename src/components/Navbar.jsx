import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);

  const links = ['Home', 'About', 'Product Range', 'Certifications', 'Contact Us'];

  const products = [
    { label: "Bolts" },
    { label: "Nuts" },
    { label: "Washers" },
    { label: "Studs" },
    { label: "Threaded Rods/Bolts" },
    { label: "Rounded Bars/Rods" },
    { label: "Clamps" },
    { label: "Lifting Products" },
    { label: "Civil Constructions Fasteners" },
    { label: "Petrochemical/ Pipelines" },
    { label: "Road Crash Barrier Fasteners" },
    { label: "Trading Products" },
  ];

  return (
    <nav className="bg-gray-300 border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        
        {/* Logo Section */}
        <div className="text-[24px] md:text-[30px] font-bold text-slate-800 tracking-tight cursor-pointer" onClick={() => setActiveTab('Home')}>
          Petrofast Engineers
        </div>

        {/* --- DESKTOP NAVIGATION --- */}
        <div className="hidden lg:flex gap-10 xl:gap-14 items-center">
          {links.map((link) => (
            <div key={link} className="relative group">
              {link === 'Product Range' ? (
                <div className="flex items-center gap-1 cursor-pointer">
                  <button
                    onClick={() => setActiveTab('Product Range')}
                    className={`text-[18px] font-bold transition-all pb-1 flex items-center gap-1 ${
                      activeTab === link || products.some(p => p.label === activeTab) 
                        ? 'text-orange-600 border-b-2 border-orange-600' 
                        : 'text-gray-500 hover:text-slate-900'
                    }`}
                  >
                    {link}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                  </button>

                  {/* Desktop Dropdown Box */}
                  <ul 
                    className="absolute left-0 top-full w-80 hidden group-hover:block z-[110] shadow-2xl rounded-b-lg border-t-4 border-[#212529] overflow-hidden" 
                    style={{ backgroundColor: 'rgb(246, 227, 167)' }}
                  >
                    {products.map((item, index) => (
                      <li key={index} className="border-b border-black/5 last:border-0 hover:bg-[#f0d68c] transition-colors">
                        <button 
                          /* FIX: Pass the specific item label to update App.js switch state */
                          onClick={() => setActiveTab(item.label)}
                          className="block w-full text-left px-6 py-3 font-medium text-[#b00000] text-[18px]"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <button
                  onClick={() => setActiveTab(link)}
                  className={`text-[18px] font-bold transition-all pb-1 ${
                    activeTab === link ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500 hover:text-slate-900'
                  }`}
                >
                  {link}
                </button>
              )}
            </div>
          ))}
        </div>

        <button className="hidden lg:block bg-[#8B4513] text-white px-6 py-2.5 rounded shadow-lg font-bold hover:bg-orange-950 transition-colors">
          Enquiry Form
        </button>

        {/* --- MOBILE TOGGLE --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-slate-800"
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      <div className={`${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'} lg:hidden overflow-hidden transition-all duration-300 bg-gray-200 border-t border-gray-300`}>
        <div className="flex flex-col p-6 space-y-4">
          {links.map((link) => (
            <div key={link}>
              {link === 'Product Range' ? (
                <>
                  <button 
                    onClick={() => setIsProductOpen(!isProductOpen)}
                    className="flex items-center justify-between w-full text-[18px] font-bold text-gray-500"
                  >
                    {link}
                    <ChevronDown size={20} className={`${isProductOpen ? 'rotate-180' : ''} transition-transform`} />
                  </button>
                  
                  {isProductOpen && (
                    <div className="mt-4 grid grid-cols-1 gap-2 pl-4 border-l-2 border-orange-600">
                      {products.map((item, index) => (
                        <button
                          key={index}
                          className="text-left text-[16px] py-2 text-[#b00000] font-medium"
                          /* FIX: Set active tab to specific product and close mobile menu */
                          onClick={() => {
                            setActiveTab(item.label);
                            setIsOpen(false);
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => {setActiveTab(link); setIsOpen(false);}}
                  className={`block w-full text-left text-[18px] font-bold ${
                    activeTab === link ? 'text-orange-600' : 'text-gray-500'
                  }`}
                >
                  {link}
                </button>
              )}
            </div>
          ))}
          <button className="w-full bg-[#8B4513] text-white py-3 rounded font-bold mt-4">
            Enquiry Form
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;