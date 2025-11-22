import React from 'react';
import { PROCESS_STEPS } from '../constants';

const Process: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            Our Simple 4-Step Process
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We've streamlined bathroom remodeling to minimize disruption to your home and life.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-200 -z-10"></div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="relative pt-4 md:pt-0">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-white border-4 border-brand-500 rounded-full flex items-center justify-center text-3xl font-bold text-brand-600 mb-6 shadow-sm">
                    {idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 px-2">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="#quote" className="inline-block bg-accent-600 hover:bg-accent-500 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg transform transition hover:-translate-y-1">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;