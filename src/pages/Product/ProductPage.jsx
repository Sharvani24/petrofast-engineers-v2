import React from 'react';
import { ArrowRight, Settings, Shield, Maximize2, Wrench, Download, Mail } from 'lucide-react';
// Imports for background images
import productBg from '../../assets/Product/product.png'; 
import productImg1 from '../../assets/Product/product1.png'; 
import productImg2 from '../../assets/Product/product2.png'; 

const ProductPage = () => {
  return (
    <>
      {/* SECTION 1: HERO (Existing Code - Unchanged) */}
      <section className="relative bg-[#001f3f] text-white overflow-hidden min-h-screen">
        <div className="absolute inset-0 z-0">
          <img src={productBg} alt="Industrial Product Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#001f3f]/80"></div> 
        </div>

        <div className="relative z-10 px-6 md:px-12 lg:px-24 xl:px-32 py-20 flex flex-col justify-center min-h-screen">
          <div className="space-y-6">
            <div className="inline-block border-2 border-[#FC8F34]/25 bg-[#944A00]/40 px-5 py-2">
              <span className="text-xs uppercase font-extrabold text-[#FC8F34] tracking-widest">
                INDUSTRIAL PRECISION
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Engineered for <br/> Performance: <br />
                <span className="text-[#ff8c00]">Our Product Range</span>
              </h1>
            </div>

            <div className="space-y-2 text-[#8B9EB3] max-w-3xl">
              <p className="text-lg md:text-xl font-medium leading-relaxed">
                High-integrity fastening solutions manufactured to international standards. Petrofast delivers reliability for the world's most demanding engineering environments.
              </p>
            </div>

            <div className="pt-6">
              <button className="inline-flex items-center gap-4 bg-[#944A00] hover:bg-[#7a3d00] text-white font-bold py-4 px-10 shadow-lg transition-all group">
                <span className="text-[18px] tracking-tight">Download Technical Catalog</span>
                <svg 
                  width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                  className="group-hover:translate-y-0.5 transition-transform"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNICAL CATEGORIES (Existing Code - Unchanged) */}
      <section className="bg-[#f8f9fa] py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-full mx-auto mb-16">
          <h2 className="text-[42px] font-bold text-[#001f3f] mb-4">Technical Categories</h2>
          <p className="text-[#43474F] max-w-3xl text-[20px] leading-relaxed">
            Precision-forged components across four core domains, meeting ASTM, ASME, and DIN standards for global industrial applications.
          </p>
        </div>

        <div className="max-w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: High-Tensile Bolts */}
          <div className="md:col-span-2 relative group overflow-hidden bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[450px]">
            <div className="absolute inset-0 z-0">
              <img src={productImg1} alt="Bolt Background" className="w-full h-full object-cover opacity-30 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-12 h-full flex flex-col justify-center">
              <h3 className="text-[32px] font-bold text-[#001f3f] mb-4">High-Tensile Bolts</h3>
              <p className="text-[#43474F] max-w-md mb-8 text-[18px] leading-relaxed">
                Critical load-bearing fasteners including ASTM A193 B7, B8, and B8M grades. Designed for high-pressure and high-temperature services.
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {['GRADE B7', 'GRADE B8M', 'ASME SA193'].map((tag) => (
                  <span key={tag} className="bg-[#001f3f] text-white text-[11px] font-bold px-4 py-1.5 tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="flex items-center translate-y-0.5 gap-3 text-[#944A00] font-bold uppercase tracking-[0.15em] text-[13px] hover:gap-5 transition-all">
                VIEW SPECIFICATIONS <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Card 2: Heavy-Duty Nuts */}
          <div className="bg-[#F3F4F5] p-12 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-t-4 border-[#944A00] flex flex-col">
            <div className="w-14 h-14 bg-[#F39C12]/10 flex items-center justify-center rounded-xl mb-10">
              <Settings className="text-[#F39C12]" size={28} />
            </div>
            <h3 className="text-[28px] font-bold text-[#001f3f] mb-5">Heavy-Duty Nuts</h3>
            <p className="text-[#43474F] mb-10 text-[19px] leading-relaxed">
              Structural hex nuts, flange nuts, and locking nuts tailored for vibration resistance and maximum torque retention.
            </p>
            <ul className="space-y-5 mb-12">
              {['ASTM A194 Grades', 'Heavy Hex Series', 'Custom Coatings'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[#001E40] text-[16px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F39C12]"></span> {item}
                </li>
              ))}
            </ul>
            <button className="mt-auto flex items-center translate-y-0.5 gap-3 text-[#944A00] font-bold uppercase tracking-[0.15em] text-[13px] hover:gap-5 transition-all">
              VIEW SPECIFICATIONS <ArrowRight size={20} />
            </button>
          </div>

          {/* Card 3: Precision Washers */}
          <div className="bg-[#001f3f] p-12 rounded-xl shadow-xl flex flex-col">
            <h3 className="text-[#FC8F34] text-[24px] font-bold mb-5">Precision Washers</h3>
            <p className="text-slate-400 mb-10 text-[17px] leading-relaxed border-b border-slate-700 pb-10">
              Plain, spring, and specialized sealing washers designed to distribute load and prevent surface marring.
            </p>
            <div className="mt-auto">
              <span className="text-slate-500 text-[11px] uppercase font-bold tracking-[0.2em] block mb-5">AVAILABLE FINISHES</span>
              <div className="flex gap-3 mb-10">
                {['ZINC PLATED', 'HOT DIP GALV'].map((finish) => (
                  <div key={finish} className="border border-slate-600 px-4 py-1.5 text-slate-300 text-[10px] font-bold">
                    {finish}
                  </div>
                ))}
              </div>
              <button className="flex items-center translate-y-0.5 gap-5 text-[#FC8F34] font-bold uppercase tracking-[0.15em] text-[13px] hover:gap-7 transition-all">
                VIEW SPECIFICATIONS <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Card 4: Specialized Fasteners */}
          <div className="md:col-span-2 relative group overflow-hidden bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 min-h-[350px]">
            <div className="absolute inset-0 z-0">
              <img 
                src={productImg2} 
                alt="Warehouse Background" 
                className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
            </div>
            
            <div className="relative z-10 p-12 h-full flex flex-col justify-center w-full md:w-2/3 lg:w-3/4">
              <h3 className="text-[28px] font-bold text-[#001f3f] mb-4">Specialized Fasteners</h3>
              <p className="text-[#43474F] max-w-xl text-[18px] leading-relaxed mb-10">
                From L-Anchor bolts for foundations to double-end studs for heat exchangers, we manufacture custom geometries for specialized civil and mechanical needs.
              </p>
              
              <button className="w-fit flex items-center gap-3 bg-[#001f3f] text-white font-bold py-4 px-8 rounded-md hover:bg-[#002d5c] transition-all">
                View Full Portfolio 
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 10V3L4 14H11V21L20 10H13Z" />
                </svg>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: THE PETROFAST ADVANTAGE (New Addition) */}
      <section className="bg-[#001f3f] py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">The Petrofast Advantage</h2>
            <div className="w-16 h-1 bg-[#944A00] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#002d5c] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Shield className="text-[#F39C12]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Corrosion Resistance</h3>
              <p className="text-[#8B9EB3] leading-relaxed max-w-sm">
                Advanced surface treatments including PTFE, Xylan, and Zinc-Nickel for extreme offshore environments.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#002d5c] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Maximize2 className="text-[#F39C12]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">High Load Capacity</h3>
              <p className="text-[#8B9EB3] leading-relaxed max-w-sm">
                Engineered for structural integrity under extreme tensile and shear stress in heavy machinery.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#002d5c] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Wrench className="text-[#F39C12]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Precision Threading</h3>
              <p className="text-[#8B9EB3] leading-relaxed max-w-sm">
                Metric and Imperial threading with tight tolerances for perfect mating and torque consistency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: NEED A CUSTOM SOLUTION (New Addition) */}
      <section className="bg-white py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto bg-[#f8f9fa] rounded-3xl p-12 md:p-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#001f3f] mb-6 tracking-tight">Need a Custom Solution?</h2>
          <p className="text-[#43474F] text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            Download our complete technical catalog for detailed dimensions and material grades, or request a quote for your specific project requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="flex items-center gap-3 bg-[#944A00] hover:bg-[#7a3d00] text-white font-bold py-4 px-8 rounded transition-all">
              <Download size={20} />
              <span>Download Technical Catalog</span>
            </button>
            <button className="flex items-center gap-3 bg-[#001f3f] hover:bg-[#00152b] text-white font-bold py-4 px-8 rounded transition-all">
              <span>Enquiry Form</span>
              <Mail size={20} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductPage;