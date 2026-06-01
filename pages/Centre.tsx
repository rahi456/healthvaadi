import React from 'react';
import { Reveal } from '../components/ui/Reveal';

const centreImages = [
  '1.jpg.jpeg',
  '2.jpg.jpeg',
 
  '5.jpg.jpeg',
  '6.jpg.jpeg',
  '7.jpg.jpeg',
  '8.jpg.jpeg',
  '9.jpg.jpeg',
  '10.jpg.jpeg',
  '11.jpg.jpeg',
  '12.jpg.jpeg',
  '13.jpg.jpeg',
  '14.jpg.jpeg',
  '15.jpg.jpeg',
  '16.jpg.jpeg',
  '17.jpg.jpeg',
  '18.jpg.jpeg',
  '19.jpg.jpeg',

  
  '1.jpg (1).jpeg',
  
  '4.jpg (1).jpeg',
  '6.jpg (1).jpeg',
  '7.jpg (1).jpeg',
];

export const Centre: React.FC = () => {
  return (
    <div className="bg-hv-cream min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Reveal>
          <div className="relative rounded-[3rem] overflow-hidden h-96 mb-16 shadow-2xl group">
             <img 
               src="/images/3.jpg (1).jpeg" 
               alt="Wellness Centre" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
             />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <h1 className="font-serif text-5xl md:text-6xl text-white font-bold tracking-tight">The Sanctuary</h1>
             </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Reveal direction="right">
                <h2 className="font-serif text-4xl text-hv-forest mb-6">Jungle-Themed Holistic Healing</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Our physical centre is designed to mimic the serenity of a forest. 
                    Healing happens faster when the nervous system is calm. 
                    Every corner of Healthvadi Centre is curated to lower cortisol and induce relaxation.
                </p>
                <ul className="space-y-4 text-hv-forest font-medium">
                    <li className="flex items-center group"><div className="w-2 h-2 bg-hv-sage rounded-full mr-3 group-hover:scale-150 transition-transform"></div> Mud Therapy Zones</li>
                    <li className="flex items-center group"><div className="w-2 h-2 bg-hv-sage rounded-full mr-3 group-hover:scale-150 transition-transform"></div> Open Air Yoga Pavilions</li>
                    <li className="flex items-center group"><div className="w-2 h-2 bg-hv-sage rounded-full mr-3 group-hover:scale-150 transition-transform"></div> Organic Herbal Kitchen</li>
                    <li className="flex items-center group"><div className="w-2 h-2 bg-hv-sage rounded-full mr-3 group-hover:scale-150 transition-transform"></div> Sound Healing Chambers</li>
                </ul>
            </Reveal>
            
            <Reveal direction="left" delay={0.2}>
	            <div className="grid grid-cols-2 gap-4">
	            	<div className="overflow-hidden rounded-2xl mt-8 shadow-lg hover:shadow-2xl transition-shadow">
	            		<img src="/images/4.jpg.jpeg" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Interior" />
	            	</div>
	            	<div className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
	            		<img src="/images/5.jpg.jpeg" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Therapy" />
	            	</div>
	            </div>
            </Reveal>
        </div>
      </div>

      {/* Healing Space Section */}
      <div className="bg-hv-cream py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl text-hv-forest mb-6">A Space Designed for Healing</h2>
              <div className="w-24 h-1 bg-hv-copper mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-gray-600 mb-4">
                The Healthvadi Centre is not designed like a hospital.
              </p>
              <p className="text-2xl font-bold text-hv-forest">
                It is designed like a sanctuary.
              </p>
            </div>
          </Reveal>
          
          <Reveal direction="up" delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="bg-hv-forest text-hv-cream p-8 rounded-3xl">
                  <p className="text-lg leading-relaxed">
                    Natural materials, jungle-inspired interiors, calm lighting, quiet spaces, and focused therapies 
                    work together to reduce stress and allow the body to heal faster.
                  </p>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-hv-sage/20 rounded-3xl rotate-3 transform group-hover:rotate-6 transition-transform duration-500"></div>
                <img 
                  src="/images/8.jpg.jpeg" 
                  alt="Healing Sanctuary" 
                  className="relative z-10 w-full h-80 object-cover rounded-3xl shadow-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <Reveal>
          <h2 className="font-serif text-4xl text-hv-forest mb-8 text-center">Centre Gallery</h2>
        </Reveal>
        <Reveal direction="up" delay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {centreImages.map((img, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow group"
              >
                <img
                  src={`/images/${img}`}
                  alt={`Healthvadi centre ${idx + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
};