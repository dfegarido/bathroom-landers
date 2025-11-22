import React from 'react';

const Gallery: React.FC = () => {
  // Using different placeholder IDs for variety
  const images = [
    { src: "https://picsum.photos/id/10/800/600", title: "Modern Walk-In Shower" },
    { src: "https://picsum.photos/id/14/800/600", title: "Luxury Soaking Tub" },
    { src: "https://picsum.photos/id/16/800/600", title: "Accessibility Solutions" },
    { src: "https://picsum.photos/id/24/800/600", title: "Full Bath Remodel" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
              Real Results, Real Fast
            </h2>
            <p className="text-lg text-gray-600">
              Browse our gallery of recently completed bathroom transformations. From safety upgrades to luxury spa retreats.
            </p>
          </div>
          <a href="#quote" className="text-brand-600 font-bold hover:text-brand-700 flex items-center gap-1 group">
            Get a Quote Now <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {images.map((img, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-md cursor-pointer">
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-90"></div>
              <div className="absolute bottom-0 left-0 p-6">
                <span className="bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">
                  After
                </span>
                <h3 className="text-white text-xl font-bold">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;