import React from 'react';
import { MapPin, Building2, PhoneCall, Mail, Send } from 'lucide-react';
import mapImg from '../assets/Contact/map.png';
import heroBg from '../assets/Home/homebg.png';

const Contact = () => {
  const contactDetails = [
    {
      icon: <MapPin className="text-[#944A00]" size={24} />,
      title: "Global Headquarters",
      details: "Shop No. C-11, Six Wishes, Dnyaneshwar Nagar, Jijamata Chowk, Talegaon Dabhade – 410506, Maharashtra, India"
    },
    {
      icon: <Building2 className="text-[#944A00]" size={24} />,
      title: "Regional Sales Office",
      details: "Unit No. 13, Unique Industrial Estate, Behind Agarwal Hospital, Waliv Village, Vasai (East), Thane – 401208, Maharashtra, India"
    },
    {
      icon: <PhoneCall className="text-[#944A00]" size={24} />,
      title: "24/7 Support Lines",
      details: (
        <div className="space-y-2">
          <p><span className="text-[10px] uppercase font-bold text-slate-400 block">Sales Enquiry</span> +91 80808 84705</p>
          <p><span className="text-[10px] uppercase font-bold text-slate-400 block">Technical Support</span> +91 99606 46524</p>
        </div>
      )
    },
    {
      icon: <Mail className="text-[#944A00]" size={24} />,
      title: "Direct Correspondence",
      details: (
        <div className="space-y-4">
          <p>petrofastengineers@gmail.com</p>
          <p className="text-[10px] uppercase font-bold text-slate-400">MON - SAT | 09:00 - 18:00 IST</p>
        </div>
      )
    }
  ];

  return (
    <main className="w-full min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[45vh] w-full flex items-center overflow-hidden">
        <img src={heroBg} className="absolute inset-0 w-full h-full object-cover" alt="Background" />
        <div className="absolute inset-0 bg-[#001f3f]/80"></div>
        {/* Consistent horizontal padding with the content below */}
        <div className="relative z-10 w-full px-6 md:px-16 lg:px-24">
          <nav className="flex text-[18px] uppercase tracking-widest text-[#799DD6] mb-4 gap-2">
            <span>Home</span> / <span className="text-[#f97316]">Contact Us</span>
          </nav>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Get in <span className="text-[#f97316]">Touch</span>
          </h1>
          <p className="text-[#799DD6] max-w-lg text-[19px] leading-relaxed">
            Connect with our engineering experts for precision-driven solutions and technical support for your global operations.
          </p>
        </div>
      </div>

      {/* Main Content Container - Optimized for Full Screen */}
      <div className="w-full px-6 md:px-16 lg:px-24 mt-14 relative z-20 pb-20">
        
        {/* Info Cards Grid - Responsive columns to fill space */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {contactDetails.map((item, idx) => (
            <div key={idx} className="bg-[#F3F4F5] p-14 shadow-xl border-l-4 border-[#944A00] min-h-[280px] flex flex-col hover:shadow-2xl transition-shadow">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-[#001f3f] font-bold text-[22px] mb-4">{item.title}</h3>
              <div className="text-slate-600 text-[18px] leading-relaxed flex-grow">
                {item.details}
              </div>
            </div>
          ))}
        </div>

        {/* Form and Map Section - Adjusted for wider screens */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-start">
          {/* Contact Form */}
          <div className="space-y-10">
            <h2 className="text-4xl font-bold text-[#001f3f]">Send us a Message</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Company</label>
                <input type="text" placeholder="Organization Ltd." className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Email Address</label>
                <input type="email" placeholder="john@company.com" className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Phone Number</label>
                <input type="text" placeholder="+91 00000 00000" className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] transition-all" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Subject</label>
                <select className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] appearance-none">
                  <option>General Inquiry</option>
                  <option>Sales Request</option>
                  <option>Technical Support</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] uppercase font-black text-slate-500 tracking-wider">Message</label>
                <textarea rows="5" placeholder="How can our engineers assist you?" className="w-full bg-[#EDEEEF] p-4 outline-none border-b-2 border-transparent focus:border-[#944A00] transition-all"></textarea>
              </div>
              <button className="bg-[#944A00] text-white px-10 py-5 font-bold flex items-center justify-between uppercase text-xs tracking-[0.2em] hover:bg-[#7a3d00] transition-all md:w-72 shadow-lg">
                Submit Enquiry <Send size={18} />
              </button>
            </form>
          </div>

          {/* Map and Support Box */}
          <div className="space-y-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img src={mapImg} alt="Map Location" className="w-full h-[550px] object-cover" />
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 flex items-center gap-6 shadow-2xl rounded-lg">
                <div className="bg-[#944A00] p-3 rounded-lg shadow-inner">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-extrabold text-[#233547] text-lg">Mumbai Logistics Hub</p>
                  <p className="text-sm text-slate-500 font-medium">Click to view on global map</p>
                </div>
              </div>
            </div>

            <div className="bg-[#001f3f] p-10 rounded-2xl flex items-center gap-8 text-white shadow-xl">
              <div className="bg-white/10 p-5 rounded-xl">
                <PhoneCall className="text-[#f97316]" size={32} />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Technical Support</h4>
                <p className="text-[#8B9EB3] text-sm font-medium leading-relaxed">Direct engineering consultation available for custom joint projects and technical specifications.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;