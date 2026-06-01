import React from 'react';
import { Reveal } from '../components/ui/Reveal';
import { 
  Flame, Moon, Wind, Utensils, Brain, 
  Activity, Droplet, Sun, Users, Anchor, Heart, ArrowRight
} from 'lucide-react';
import { Pillar } from '../types';

const pillars: Pillar[] = [
  { id: 1, title: "Diet & Nutrition", icon: "Utensils", description: "Food as medicine. Timing, combination, and quality tailored to your gut health." },
  { id: 2, title: "Sleep Hygiene", icon: "Moon", description: "Restoring the circadian rhythm for deep cellular repair and hormonal balance." },
  { id: 3, title: "Physical Movement", icon: "Activity", description: "Yoga and functional movement designed to stimulate circulation without depletion." },
  { id: 4, title: "Breath (Pranayama)", icon: "Wind", description: "Regulating the life force. Stress management through controlled respiration." },
  { id: 5, title: "Mental Resilience", icon: "Brain", description: "Meditation and mindfulness to lower cortisol and improve cognitive clarity." },
  { id: 6, title: "Gut Health", icon: "Flame", description: "Igniting the Agni (digestive fire). The root of all immunity lies in the gut." },
  { id: 7, title: "Hydration Science", icon: "Droplet", description: "Water structure and intake timing for optimal lymphatic drainage." },
  { id: 8, title: "Sun & Nature", icon: "Sun", description: "Reconnecting with elemental forces for Vitamin D and grounding." },
  { id: 9, title: "Social Wellbeing", icon: "Users", description: "Community connection and positive relationships as health markers." },
  { id: 10, title: "Purpose (Dharma)", icon: "Anchor", description: "Aligning daily actions with a higher sense of duty and purpose." },
  { id: 11, title: "Detoxification", icon: "Heart", description: "Regular cleansing of toxins (Ama) through natural methods." },
];

const getIcon = (name: string) => {
  switch (name) {
    case 'Utensils': return <Utensils className="h-6 w-6" />;
    case 'Moon': return <Moon className="h-6 w-6" />;
    case 'Activity': return <Activity className="h-6 w-6" />;
    case 'Wind': return <Wind className="h-6 w-6" />;
    case 'Brain': return <Brain className="h-6 w-6" />;
    case 'Flame': return <Flame className="h-6 w-6" />;
    case 'Droplet': return <Droplet className="h-6 w-6" />;
    case 'Sun': return <Sun className="h-6 w-6" />;
    case 'Users': return <Users className="h-6 w-6" />;
    case 'Anchor': return <Anchor className="h-6 w-6" />;
    case 'Heart': return <Heart className="h-6 w-6" />;
    default: return <Activity className="h-6 w-6" />;
  }
};

export const System: React.FC = () => {
  return (
    <>
      {/* Banner */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/9.jpg.jpeg"
            alt="The 11-Pillar Framework"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <Reveal direction="down">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight">The 11-Pillar Framework</h1>
            <p className="text-xl md:text-2xl font-light text-gray-200">
              Health is not a single act, but a system of interconnected pillars.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Page Content */}
      <div className="bg-hv-forest min-h-screen pt-24 pb-20 text-hv-cream overflow-hidden">
       {/* Centered Methodology Header */}
       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal direction="down">
            <div className="text-center mb-20">
              <span className="text-hv-sage font-bold tracking-widest uppercase text-sm animate-pulse">Our Methodology</span>
              <h1 className="font-serif text-5xl md:text-6xl mt-4 mb-6">The 11-Pillar Framework</h1>
              <p className="max-w-2xl mx-auto text-gray-300 text-lg">
                Health is not a single act, but a system. We have deconstructed wellness into 11 fundamental pillars. 
                Neglecting one destabilizes the whole.
              </p>
            </div>
          </Reveal>
       </div>

       {/* Full Width Pillars Grid */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Pillars with Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* First Row: Pillar + Image */}
            <Reveal delay={0.1} direction="up" className="h-full">
              <div className="bg-hv-forest border border-hv-sage/30 p-8 rounded-3xl hover:bg-[#C9B08C] hover:border-[#C9B08C] transition-all duration-500 h-full group hover:-translate-y-2 hover:shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-serif font-bold text-hv-sage/20 group-hover:text-hv-forest/20 transition-colors duration-500">01</span>
                  <div className="bg-hv-sage/20 p-3 rounded-full text-hv-sage group-hover:bg-hv-forest group-hover:text-[#C9B08C] transition-all duration-500 transform group-hover:rotate-12">
                    <Utensils className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-hv-forest transition-colors duration-500">Diet & Nutrition</h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-hv-forest/80 transition-colors duration-500">
                  Food as medicine. Timing, combination, and quality tailored to your gut health.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2} direction="up">
              <div className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <img 
                  src="/images/15.jpg.jpeg" 
                  alt="Nutrition" 
                  className="w-full h-full min-h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hv-forest/80 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h4 className="font-serif text-2xl font-bold mb-2">Nutritional Wisdom</h4>
                    <p className="text-sm opacity-90">Ancient knowledge meets modern science</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3} direction="up" className="h-full">
              <div className="bg-hv-forest border border-hv-sage/30 p-8 rounded-3xl hover:bg-[#C9B08C] hover:border-[#C9B08C] transition-all duration-500 h-full group hover:-translate-y-2 hover:shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-serif font-bold text-hv-sage/20 group-hover:text-hv-forest/20 transition-colors duration-500">02</span>
                  <div className="bg-hv-sage/20 p-3 rounded-full text-hv-sage group-hover:bg-hv-forest group-hover:text-[#C9B08C] transition-all duration-500 transform group-hover:rotate-12">
                    <Moon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-hv-forest transition-colors duration-500">Sleep Hygiene</h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-hv-forest/80 transition-colors duration-500">
                  Restoring the circadian rhythm for deep cellular repair and hormonal balance.
                </p>
              </div>
            </Reveal>

            {/* Second Row: Image + Pillar */}
            <Reveal delay={0.4} direction="up">
              <div className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <img 
                  src="/images/8.jpg.jpeg" 
                  alt="Sleep" 
                  className="w-full h-full min-h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hv-forest/80 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h4 className="font-serif text-2xl font-bold mb-2">Restorative Sleep</h4>
                    <p className="text-sm opacity-90">Aligning with natural rhythms</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.5} direction="up" className="h-full">
              <div className="bg-hv-forest border border-hv-sage/30 p-8 rounded-3xl hover:bg-[#C9B08C] hover:border-[#C9B08C] transition-all duration-500 h-full group hover:-translate-y-2 hover:shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-serif font-bold text-hv-sage/20 group-hover:text-hv-forest/20 transition-colors duration-500">03</span>
                  <div className="bg-hv-sage/20 p-3 rounded-full text-hv-sage group-hover:bg-hv-forest group-hover:text-[#C9B08C] transition-all duration-500 transform group-hover:rotate-12">
                    <Activity className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-hv-forest transition-colors duration-500">Physical Movement</h3>
                <p className="text-sm text-gray-400 leading-relaxed group-hover:text-hv-forest/80 transition-colors duration-500">
                  Yoga and functional movement designed to stimulate circulation without depletion.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.6} direction="up">
              <div className="relative group overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <img 
                  src="/images/7.jpg.jpeg" 
                  alt="Movement" 
                  className="w-full h-full min-h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hv-forest/80 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h4 className="font-serif text-2xl font-bold mb-2">Conscious Movement</h4>
                    <p className="text-sm opacity-90">Energy cultivation through practice</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Remaining Pillars in Compact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {pillars.slice(3).map((pillar, index) => (
              <Reveal key={pillar.id} delay={(index + 7) * 0.1} direction="up" className="h-full">
                <div className="bg-hv-forest border border-hv-sage/30 p-8 rounded-3xl hover:bg-[#C9B08C] hover:border-[#C9B08C] transition-all duration-500 h-full group hover:-translate-y-2 hover:shadow-xl">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-serif font-bold text-hv-sage/20 group-hover:text-hv-forest/20 transition-colors duration-500">
                      {pillar.id < 10 ? `0${pillar.id}` : pillar.id}
                    </span>
                    <div className="bg-hv-sage/20 p-3 rounded-full text-hv-sage group-hover:bg-hv-forest group-hover:text-[#C9B08C] transition-all duration-500 transform group-hover:rotate-12">
                      {getIcon(pillar.icon)}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-hv-forest transition-colors duration-500">{pillar.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed group-hover:text-hv-forest/80 transition-colors duration-500">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
             
             {/* Call to action card */}
             <Reveal delay={pillars.length * 0.1} direction="up" className="h-full">
                <div className="bg-gradient-to-br from-hv-copper to-hv-clay p-8 rounded-3xl h-full flex flex-col justify-center items-center text-center shadow-lg transform hover:scale-[1.02] transition-transform">
                    <h3 className="text-2xl font-serif font-bold mb-4">Experience the System</h3>
                    <p className="text-white/80 text-sm mb-6">Start your evaluation today.</p>
                    <a href="#/join" className="group bg-white text-hv-copper px-6 py-2 rounded-full font-bold text-sm hover:shadow-lg transition-all flex items-center">
                        Get Started <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
             </Reveal>
          </div>

          {/* Complete Health System Section - Centered */}
          <div className="mt-24 mb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <Reveal direction="up">
                <div className="mb-16">
                  <h2 className="font-serif text-4xl text-hv-cream mb-6">A Complete Health System — Not Isolated Solutions</h2>
                  <div className="w-24 h-1 bg-hv-sage mx-auto rounded-full"></div>
                </div>
              </Reveal>
              
              <Reveal direction="up" delay={0.2}>
                <div className="bg-gradient-to-br from-hv-sage/20 to-hv-forest/40 p-12 rounded-[3rem] border border-hv-sage/30 inline-block">
                  <p className="text-xl text-hv-cream leading-relaxed mb-8 text-center">
                    Health does not exist in parts. Sleep affects digestion. Digestion affects immunity. 
                    Stress affects hormones. Ignoring one weakens the whole.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed text-center">
                    Healthvadi operates through a structured, integrated health system that addresses the root 
                    causes of imbalance instead of masking outcomes.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* System in Action Gallery */}
          <div className="mt-20">
            <Reveal direction="up">
              <h2 className="font-serif text-4xl text-hv-cream mb-12 text-center">System in Action</h2>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[
                '/images/4.jpg (1).jpeg',
                '/images/6.jpg (1).jpeg',
                '/images/7.jpg (1).jpeg',
                '/images/3.jpg (1).jpeg'
              ].map((src, idx) => (
                <Reveal key={idx} delay={idx * 0.1} direction="up">
                  <div className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                    <img 
                      src={src} 
                      alt={`System ${idx + 1}`} 
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-sm font-medium">Pillar {idx + 1} in Practice</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

       </div>
      </div>
    </>
  );
};