import React from 'react';
import { Reveal } from '../components/ui/Reveal';
import { Feather, Sun, Droplet } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export const Philosophy: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <>
      {/* Banner */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/7.jpg (1).jpeg"
            alt="Our Philosophy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <Reveal direction="down">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight">{t('philosophy.title')}</h1>
            <p className="text-xl md:text-2xl font-light text-gray-200">
              {t('philosophy.subtitle')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Page Content */}
      <div className="bg-hv-cream min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal>
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-hv-forest mb-6">{t('philosophy.title')}</h1>
            <div className="h-1 w-24 bg-hv-copper mx-auto"></div>
            <p className="mt-8 text-xl text-gray-600 leading-relaxed">
              {t('philosophy.subtitle')} 
              {t('philosophy.description')}
            </p>
          </div>
        </Reveal>

        {/* Core Tenets with Images */}
        <div className="space-y-16">
            {/* First Tenet with Image */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <Reveal delay={0.2} direction="right">
                    <div className="order-2 lg:order-1">
                        <div className="group bg-white p-10 rounded-3xl shadow-lg border-l-8 border-hv-sage hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="bg-hv-cream p-4 rounded-full inline-block mb-4 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                                <Feather className="h-8 w-8 text-hv-forest" />
                            </div>
                            <h2 className="font-serif text-3xl text-hv-forest mb-4">Body Uniqueness</h2>
                            <p className="text-gray-600 leading-7">
                                Modern medicine often treats the 'average' human. Ayurveda teaches us that every constitution (Prakriti) is different. 
                                What cures one may harm another. Our philosophy begins with deep respect for this individuality.
                            </p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={0.3} direction="left">
                    <div className="order-1 lg:order-2">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-hv-sage/20 rounded-3xl rotate-3 transform group-hover:rotate-6 transition-transform duration-500"></div>
                            <img 
                                src="/images/10.jpg.jpeg" 
                                alt="Body Uniqueness" 
                                className="relative z-10 w-full h-80 object-cover rounded-3xl shadow-xl group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>

            {/* Second Tenet with Image */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <Reveal delay={0.4} direction="left">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-hv-forest/20 rounded-3xl -rotate-3 transform group-hover:-rotate-6 transition-transform duration-500"></div>
                        <img 
                            src="/images/11.jpg.jpeg" 
                            alt="Discipline as Medicine" 
                            className="relative z-10 w-full h-80 object-cover rounded-3xl shadow-xl group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </Reveal>
                <Reveal delay={0.5} direction="right">
                    <div className="group bg-white p-10 rounded-3xl shadow-lg border-l-8 border-hv-forest hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="bg-hv-cream p-4 rounded-full inline-block mb-4 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                            <Sun className="h-8 w-8 text-hv-forest" />
                        </div>
                        <h2 className="font-serif text-3xl text-hv-forest mb-4">Discipline as Medicine</h2>
                        <p className="text-gray-600 leading-7">
                            We believe the most potent drug is a disciplined routine (Dinacharya). 
                            Sleeping with the sun, eating with the digestive fire, and moving with intent creates a foundation that disease cannot easily breach.
                        </p>
                    </div>
                </Reveal>
            </div>

            {/* Third Tenet with Image */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <Reveal delay={0.6} direction="right">
                    <div className="order-2 lg:order-1">
                        <div className="group bg-white p-10 rounded-3xl shadow-lg border-l-8 border-hv-copper hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="bg-hv-cream p-4 rounded-full inline-block mb-4 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                                <Droplet className="h-8 w-8 text-hv-forest" />
                            </div>
                            <h2 className="font-serif text-3xl text-hv-forest mb-4">Nature-Science Integration</h2>
                            <p className="text-gray-600 leading-7">
                                We do not reject modernity; we contextulize it. We use modern diagnostics to track progress, but our interventions are rooted in nature—earth, water, air, fire, and space.
                            </p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={0.7} direction="left">
                    <div className="order-1 lg:order-2">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-hv-copper/20 rounded-3xl rotate-3 transform group-hover:rotate-6 transition-transform duration-500"></div>
                            <img 
                                src="/images/12.jpg.jpeg" 
                                alt="Nature Science Integration" 
                                className="relative z-10 w-full h-80 object-cover rounded-3xl shadow-xl group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>

        {/* Image Gallery Section */}
        <div className="mt-24">
            <Reveal direction="up">
                <h2 className="font-serif text-4xl text-hv-forest mb-12 text-center">Philosophy in Practice</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    '/images/13.jpg.jpeg',
                    '/images/14.jpg.jpeg', 
                    '/images/15.jpg.jpeg',
                    '/images/16.jpg.jpeg',
                    '/images/17.jpg.jpeg',
                    '/images/18.jpg.jpeg',
                    '/images/19.jpg.jpeg',
                    '/images/IMG-20260115-WA0006.jpg.jpeg'
                ].map((src, idx) => (
                    <Reveal key={idx} delay={idx * 0.1} direction="up">
                        <div className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                            <img 
                                src={src} 
                                alt={`Philosophy ${idx + 1}`} 
                                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>

        {/* Manifesto */}
        <div className="mt-20 p-12 bg-hv-forest rounded-[3rem] text-center text-hv-cream relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                 <svg width="100%" height="100%">
                     <pattern id="leaf-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                         <circle cx="20" cy="20" r="2" fill="#fff" />
                     </pattern>
                     <rect width="100%" height="100%" fill="url(#leaf-pattern)" />
                 </svg>
             </div>
             <Reveal>
                <h3 className="font-serif text-3xl mb-6">The Healthvadi Promise</h3>
                <p className="text-lg font-light italic opacity-90">
                    "We promise to guide you, not just treat you. To empower you with knowledge of your own body, and to walk with you on the path from illness to wellness, and from wellness to vitality."
                </p>
             </Reveal>
        </div>

      </div>
      </div>
    </>
  );
};