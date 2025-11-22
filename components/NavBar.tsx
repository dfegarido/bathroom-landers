import React from 'react';
import { Phone } from 'lucide-react';

const NavBar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top Banner */}
      <div className="bg-brand-900 text-white text-center py-2 px-4 text-xs md:text-sm font-medium">
        🎉 Limited Time Offer: Save 50% on Installation + No Payments for 12 Months!
      </div>
      
      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src="https://homezies.com/wp-content/uploads/2025/05/logo-v2.webp" alt="Homezies" className="h-8 md:h-10 w-auto" />
            <span className="hidden md:block text-sm text-gray-400 font-medium tracking-wide border-l border-gray-300 pl-3">
              Bathroom Remodeling
            </span>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <a href="tel:+18005550199" className="hidden md:flex flex-col items-end text-right group">
              <span className="text-xs text-gray-500">Speak to an expert</span>
              <span className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition flex items-center gap-1">
                <Phone size={18} className="fill-current" /> (800) 555-0199
              </span>
            </a>
            <a href="#quote" className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full font-bold shadow-md transition text-sm md:text-base">
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;