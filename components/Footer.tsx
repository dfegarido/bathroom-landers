import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 pt-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid Section */}
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          {/* Column 1: Newsletter */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Sign Up for Smart Home Updates</h3>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              Get expert home improvement guides and cost-saving advice right in your inbox.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-900"
              />
              <button 
                type="submit" 
                className="w-full bg-[#0f3e28] hover:bg-[#1a5c3d] text-white font-bold py-3 px-4 rounded-md uppercase tracking-wide text-sm transition-colors"
              >
                Join Free Newsletter
              </button>
            </form>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h3 className="text-xl font-normal text-gray-900 mb-4">Useful Links</h3>
            <ul className="space-y-2">
              {['Solar', 'Bathroom', 'Windows', 'Plumbing', 'Gutters'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700 font-bold hover:text-brand-600 transition-colors text-sm block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Project Planning */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Project Planning</h3>
            <ul className="space-y-2 mb-8">
              {['Interior', 'Exterior', 'Other'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-700 font-bold hover:text-brand-600 transition-colors text-sm block py-1">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Estimate Project Cost</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-700 font-bold hover:text-brand-600 transition-colors text-sm block py-1">
                  Cost Calculators
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 font-bold hover:text-brand-600 transition-colors text-sm block py-1">
                  Cost Guides
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Tools & Support */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Home Owner Tools</h3>
            <ul className="space-y-2 mb-8">
              <li>
                <a href="#" className="text-gray-700 font-bold hover:text-brand-600 transition-colors text-sm block py-1">
                  Home Owner Insights
                </a>
              </li>
            </ul>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-500 hover:text-brand-600 transition-colors text-sm block py-1">
                  Contact Us
                </a>
              </li>
              <li className="text-gray-500 text-sm py-1">
                General Inquiries:
                <a href="mailto:chris@homezies.com" className="block text-gray-900 font-bold hover:text-brand-600 mt-1">
                  chris@homezies.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Divider Section */}
        <div className="border-t border-gray-200 py-12 grid md:grid-cols-3 gap-8 items-start">
          {/* Left: Logo & Info */}
          <div className="space-y-4">
            <img src="https://homezies.com/wp-content/uploads/2025/05/logo-v2.webp" alt="Homezies" className="h-10 w-auto" />
            <div className="text-sm text-gray-500 leading-relaxed">
              <p>67 West Street,</p>
              <p>Brooklyn, NY 11222</p>
              <p>(201) 687-9276</p>
              <p className="mt-2">&copy; 2025 Homezies</p>
            </div>
          </div>

          {/* Middle: Privacy */}
          <div className="text-sm text-gray-600 space-y-4">
            <div className="flex flex-wrap gap-x-1 font-bold text-gray-800">
              <a href="#" className="hover:underline">Privacy Notice</a> | 
              <a href="#" className="hover:underline">Terms of Use</a> | 
              <a href="#" className="hover:underline">E-Sign Consent</a>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              This site is protected by reCAPTCHA and the Google <a href="#" className="font-bold text-gray-700">Privacy Policy</a> and <a href="#" className="font-bold text-gray-700">Terms of Service</a> apply.
            </p>
          </div>

          {/* Right: Socials */}
          <div className="flex justify-start md:justify-end gap-4">
            <a href="#" className="bg-[#1e3a2f] hover:bg-brand-600 text-white p-2 rounded transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" className="bg-[#1e3a2f] hover:bg-brand-600 text-white p-2 rounded transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="#" className="bg-[#1e3a2f] hover:bg-brand-600 text-white p-2 rounded transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" className="bg-[#1e3a2f] hover:bg-brand-600 text-white p-2 rounded transition-colors">
              <Youtube size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Disclaimer Bar */}
      <div className="bg-[#134e38] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white text-center text-sm leading-relaxed opacity-90 font-light">
            Homezies.com is a free service to assist homeowners in connecting with local service providers. All contractors/providers are independent and Home does not warrant or guarantee any work performed. It is the responsibility of the homeowner to verify that the hired contractor furnishes the necessary license and insurance required for the work being performed. All persons depicted in a photo or video are actors or models and not contractors listed on homezies.com.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;