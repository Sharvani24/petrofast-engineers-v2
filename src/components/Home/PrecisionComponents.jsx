import React from 'react';
import { ArrowUpRight } from 'lucide-react'; // Using lucide-react for arrows
// Assuming you run: npm install lucide-react

// Import your images - Make sure the paths are correct for your structure
import component1 from '../../assets/Home/component1.png'; // Path to Anchor Bolts image
import component2 from '../../assets/Home/component2.png'; // Path to Hex Nuts image
import component3 from '../../assets/Home/component3.png'; // Path to Thread Bars image

const PrecisionComponents = () => {
  const products = [
    { name: "Anchor Bolts", image: component1 },
    { name: "Hex Nuts", image: component2 },
    { name: "Thread Bars", image: component3 },
  ];
  return (
    <section className="bg-white py-24 px-10 md:px-20 w-full">
      <div className="max-w-full mx-auto">
        
        {/* Section Header with "View Full Catalog" link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="text-5xl font-extrabold text-[#001f3f]">
              Precision Components
            </h2>
            <p className="text-gray-600 leading-relaxed text-[22px] font-medium">
              Our core product lineup serving global construction and manufacturing sectors.
            </p>
          </div>
          
          {/* View Full Catalog Link */}
          <a 
            href="#" 
            className="text-[#8B4513] font-bold text-[25px] flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            View Full Catalog
            <ArrowUpRight className="w-6 h-6" strokeWidth={3} />
          </a>
        </div>

        {/* 3-Column Image Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div 
              key={index} 
              className="bg-[#E9ECEF] rounded-2xl overflow-hidden shadow-sm flex flex-col group transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              {/* Product Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Product Info Bar */}
              <div className="p-8 flex items-center justify-between border-t border-slate-100">
                <h3 className="text-xl font-bold text-[#001f3f]">
                  {product.name}
                </h3>
                
                {/* Brown Arrow Icon */}
                <div className="text-[#8B4513]">
                  <ArrowUpRight className="w-7 h-7" strokeWidth={3}/>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrecisionComponents;