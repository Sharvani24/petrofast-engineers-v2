import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#001f3f] text-white pt-20 pb-10 px-6 md:px-16 w-full mt-auto">
      <div className="max-w-full mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Petrofast Engineers</h3>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              Precision engineering and manufacturing of high-tensile fasteners for global infrastructure projects. Excellence delivered since 1999.
            </p>
          </div>

          {/* Solutions Links */}
          <div className="space-y-6">
            <h4 className="text-[#944A00] font-bold tracking-widest uppercase text-sm">Solutions</h4>
            <ul className="space-y-4 text-slate-300">
              <li><a href="/products" className="hover:text-white transition-colors">Product Range</a></li>
              <li><a href="/specs" className="hover:text-white transition-colors">Technical Specs</a></li>
              <li><a href="/certifications" className="hover:text-white transition-colors">Quality Certifications</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-6">
            <h4 className="text-[#944A00] font-bold tracking-widest uppercase text-sm">Company</h4>
            <ul className="space-y-4 text-slate-300">
              <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="https://linkedin.com" className="hover:text-white transition-colors">LinkedIn</a></li>
            </ul>
          </div>

          {/* Global Sales Contact */}
          <div className="space-y-6">
            <h4 className="text-[#944A00] font-bold tracking-widest uppercase text-sm">Global Sales</h4>
            <ul className="space-y-4 text-slate-300">
              <li className="break-words">petrofastengineers@gmail.com</li>
              <li>+91 8080884705</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm tracking-[0.1em] uppercase">
            © {currentYear} PETROFAST ENGINEERS. ALL RIGHTS RESERVED. PRECISION IN ENGINEERING.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;