import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const LeadForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectType: '',
    zipCode: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, submit to backend here
    setStep(3);
  };

  return (
    <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-md border-t-4 border-accent-500">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-heading font-bold text-gray-900">
          Get Your Free Quote
        </h3>
        <p className="text-gray-600 text-sm mt-2">
          Find out how much you can save today!
        </p>
      </div>

      {step === 1 && (
        <div className="space-y-4 animate-fadeIn">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">What is your project?</label>
            <select
              name="projectType"
              value={formData.projectType}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
            >
              <option value="">Select a service...</option>
              <option value="tub-to-shower">Tub to Shower Conversion</option>
              <option value="shower-replacement">Shower Replacement</option>
              <option value="tub-replacement">Bathtub Replacement</option>
              <option value="walk-in-tub">Walk-in Tub</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
            <input
              type="text"
              name="zipCode"
              placeholder="e.g. 12345"
              value={formData.zipCode}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
            />
          </div>
          <button
            onClick={nextStep}
            disabled={!formData.projectType || !formData.zipCode}
            className="w-full bg-accent-600 hover:bg-accent-500 text-white font-bold py-4 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue <ArrowRight size={20} />
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                required
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                required
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              required
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-accent-600 hover:bg-accent-500 text-white font-bold py-4 rounded-lg shadow-lg transform transition hover:-translate-y-0.5"
          >
            Get My Free Quote
          </button>
          <p className="text-xs text-gray-500 text-center mt-2">
            By clicking above, you authorize Homezies to call or text you about your project.
          </p>
        </form>
      )}

      {step === 3 && (
        <div className="text-center py-8 animate-fadeIn">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Request Received!</h3>
          <p className="text-gray-600">
            Thanks {formData.firstName}! One of our bathroom specialists will contact you shortly to schedule your free consultation.
          </p>
        </div>
      )}
    </div>
  );
};

export default LeadForm;