import React from 'react';
import { Mail, Phone } from 'lucide-react';

const ContactForm = () => {
  return (
    <section className="bg-slate-50 py-24 px-6 md:px-16 w-full">
      <div className="max-w-full mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Left Side: Contact Info (Navy) */}
        <div className="bg-[#001f3f] w-full md:w-[40%] p-12 md:p-16 flex flex-col justify-between text-white relative">
          {/* Decorative orange side border */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-[#944A00]"></div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
              Call to Action
            </h2>
            <p className="text-[#799DD6] text-[18px] leading-relaxed mb-12">
              Looking for Reliable Industrial Fasteners? <br />
              Partner with Petrofast Engineers for durable, precision-engineered fastening solutions tailored to your industrial requirements. <br />
              Get in Touch Today for Competitive Pricing & Technical Support
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="p-2 rounded-lg bg-slate-800 text-[#FC8F34] group-hover:bg-[#944A00] group-hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">petrofastengineers@gmail.com</span>
            </div>
            
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="p-2 rounded-lg bg-slate-800 text-[#FC8F34] group-hover:bg-[#944A00] group-hover:text-white transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <span className="text-lg font-medium">+91 8080884705</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form (White) */}
        <div className="w-full md:w-[60%] p-12 md:p-16 bg-white">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            
            {/* Full Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all"
              />
            </div>

            {/* Company Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Company Name</label>
              <input 
                type="text" 
                placeholder="Industrial Solutions Ltd." 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all"
              />
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Phone Number</label>
              <input 
                type="text" 
                placeholder="+1 (555) 000-0000" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all"
              />
            </div>

            {/* Email - Changed from Product Interest */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                placeholder="Enter Your Email Id" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all"
              />
            </div>

            {/* Product Requirement - Changed from Product Interest Select */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Product Requirement</label>
              <input 
                type="text" 
                placeholder="Enter Your Product Requirement" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm font-bold text-[#001f3f] uppercase tracking-wider">Your Message</label>
              <textarea 
                rows="4" 
                placeholder="Please describe your technical requirements or project scope..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-4 outline-none focus:ring-2 focus:ring-[#944A00]/20 focus:border-[#944A00] transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4">
              <button 
                type="submit" 
                className="w-full bg-[#944A00] text-white font-bold py-5 rounded-lg text-xl hover:bg-[#7a3d00] transition-all shadow-lg active:scale-[0.98]"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;