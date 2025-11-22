import React from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-gray-900 bg-white">
      <NavBar />
      <main>
        <Hero />
        <Features />
        <Gallery />
        <Process />
        <Testimonials />
        
        {/* Final CTA Strip */}
        <section className="bg-brand-50 py-12 border-t border-brand-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Ready to transform your bathroom?</h2>
              <p className="text-gray-600">Lock in your price today with our special internet offer.</p>
            </div>
            <div className="flex gap-4">
               <a href="tel:+18005550199" className="px-6 py-3 bg-white border border-gray-300 rounded-lg font-bold text-gray-700 hover:bg-gray-50 transition">
                 Call (800) 555-0199
               </a>
               <a href="#quote" className="px-6 py-3 bg-accent-600 hover:bg-accent-500 text-white rounded-lg font-bold shadow-md transition">
                 Get Free Quote
               </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;