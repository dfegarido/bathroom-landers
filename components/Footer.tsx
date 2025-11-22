import React from 'react';
import { TRUST_BADGES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12 border-b border-gray-800 pb-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-3xl font-heading font-extrabold text-white mb-4 block">
              Homezies
            </span>
            <p className="text-gray-400 max-w-sm mb-6">
              The premier destination for high-quality, efficient, and affordable bathroom remodeling solutions. We bring the showroom to your living room.
            </p>
            <div className="flex gap-4">
               {/* Social Icons Placeholders */}
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-600 transition cursor-pointer">
                 <span className="font-bold">f</span>
               </div>
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-600 transition cursor-pointer">
                 <span className="font-bold">in</span>
               </div>
               <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-brand-600 transition cursor-pointer">
                 <span className="font-bold">t</span>
               </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#quote" className="hover:text-white transition">Get Quote</a></li>
              <li><a href="#" className="hover:text-white transition">Our Process</a></li>
              <li><a href="#" className="hover:text-white transition">Warranty Info</a></li>
              <li><a href="#" className="hover:text-white transition">Financing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>1-800-555-0199</li>
              <li>support@homezies.com</li>
              <li>123 Remodel Way,<br/>Suite 100<br/>Austin, TX 78701</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            {TRUST_BADGES.map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-500">
                <badge.icon size={20} />
                <span className="text-xs font-semibold uppercase">{badge.label}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600">
            &copy; {new Date().getFullYear()} Homezies. All rights reserved. <a href="#" className="underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;