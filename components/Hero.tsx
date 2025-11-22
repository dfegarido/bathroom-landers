import React from 'react';
import LeadForm from './LeadForm';
import { Star, Phone } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=2000&auto=format&fit=crop" 
          alt="Modern Bathroom" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent md:from-white/95 md:via-white/50 md:to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6 max-w-lg">
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span className="text-sm font-semibold text-gray-800">4.9/5 Average Rating</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-gray-900 leading-tight">
              The Bathroom of Your Dreams in <span className="text-brand-600">As Little As 1 Day</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 font-medium">
              Upgrade your home with a beautiful, durable, and low-maintenance bath or shower. Affordable financing available.
            </p>

            <ul className="space-y-3">
              {['Free In-Home Consultation', 'Lifetime Warranty on Parts & Labor', 'Certified Factory Installers'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-800 font-medium">
                  <div className="bg-green-100 p-1 rounded-full">
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            {/* Mobile Only Call CTA */}
            <div className="md:hidden pt-6">
                <a href="tel:+18005550199" className="flex items-center justify-center w-full bg-brand-600 text-white text-xl font-heading font-bold py-5 rounded-full shadow-xl hover:bg-brand-700 transition-all transform active:scale-95 animate-[bounce_2s_infinite]">
                    <Phone className="w-6 h-6 mr-3" />
                    Call For Free Quote
                </a>
                <div className="mt-3 flex justify-center items-center gap-2 text-sm text-gray-600 font-medium">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    Live Agents Available Now
                </div>
            </div>
          </div>

          {/* Right Content - Form (DESKTOP ONLY) */}
          <div className="hidden md:flex justify-end" id="quote">
            <LeadForm />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;