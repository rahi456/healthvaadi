import React from 'react';
import { Reveal } from '../components/ui/Reveal';
import { Check, Target, Activity, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    title: "Veda Starter",
    subtitle: "The Foundation",
    description: "A comprehensive assessment and initial lifestyle correction plan.",
    duration: "3 Months",
    price: "₹15,000",
    features: [
      "Full Body Nadi Pariksha",
      "Basic Diet Plan",
      "Access to Yoga Video Library",
      "1 Online Consultation/Month",
      "Healthvadi Digital ID"
    ],
    highlight: false
  },
  {
    title: "Warrior Transformation",
    subtitle: "Complete Overhaul",
    description: "Intensive program for reversal of lifestyle disorders (Diabetes, BP, Obesity).",
    duration: "6 Months",
    price: "₹45,000",
    features: [
      "All features of Veda Starter",
      "Personalized Herbal Supplements",
      "Weekly Progress Tracking",
      "Unlimited Chat Support",
      "2 Centre Visits included",
      "Customized Detox Protocol"
    ],
    highlight: true
  },
  {
    title: "Lifetime Guardian",
    subtitle: "Sustained Vitality",
    description: "For those who have achieved balance and want to maintain it forever.",
    duration: "Annual",
    price: "₹75,000",
    features: [
      "Priority Access to Dr. Chavhanke",
      "Family Health Coverage (up to 4)",
      "Quarterly Detailed Screenings",
      "Seasonal Cleansing Kits",
      "VIP Access to Wellness Events"
    ],
    highlight: false
  }
];

export const Programs: React.FC = () => {
  return (
    <>
      {/* Banner */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/8.jpg.jpeg"
            alt="Our Programs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <Reveal direction="down">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight">Our Programs</h1>
            <p className="text-xl md:text-2xl font-light text-gray-200">
              Choose your path to lasting vitality and disciplined wellness.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Page Content */}
      <div className="bg-hv-cream min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Reveal>
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl text-hv-forest mb-4">Programs & Services</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the path that suits your current health status and goals. 
              All programs are overseen by our expert panel.
            </p>
          </div>
        </Reveal>

        {/* Commitment Section - Simplified */}
        <Reveal delay={0.2} className="mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl text-hv-forest mb-6">Choose the Depth of Your Commitment</h2>
            <div className="w-16 h-1 bg-hv-copper mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every individual is at a different stage of health. Healthvadi offers structured paths 
              based on how deep correction is required and how committed you are to change.
            </p>
          </div>
        </Reveal>

        {/* Small Image Section */}
        {/* <Reveal delay={0.1} className="mb-12">
          <div className="relative group overflow-hidden rounded-3xl shadow-xl max-w-4xl mx-auto">
            <img 
              src="/images/IMG-20260215-WA0005.jpg.jpeg" 
              alt="Wellness Programs" 
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-hv-forest/70 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="font-serif text-3xl font-bold mb-2">Transformative Wellness</h3>
                <p className="text-lg opacity-90">Choose your path to lasting vitality</p>
              </div>
            </div>
          </div>
        </Reveal> */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {programs.map((prog, idx) => (
            <Reveal key={idx} delay={idx * 0.2}>
              <div 
                className={`rounded-[2rem] p-8 relative transition-all duration-300 hover:shadow-2xl ${
                  prog.highlight 
                    ? 'bg-hv-forest text-hv-cream transform md:-translate-y-4 shadow-xl border-4 border-hv-sage' 
                    : 'bg-white text-hv-forest border border-hv-sand'
                }`}
              >
                {prog.highlight && (
                  <div className="absolute top-0 right-0 bg-hv-copper text-white text-xs font-bold px-4 py-1 rounded-bl-xl rounded-tr-xl">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="font-serif text-2xl font-bold">{prog.title}</h3>
                <p className={`text-sm mb-6 ${prog.highlight ? 'text-hv-leaf' : 'text-hv-copper'}`}>{prog.subtitle}</p>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold">{prog.price}</span>
                  <span className="text-sm opacity-70"> / {prog.duration}</span>
                </div>

                <p className={`text-sm mb-8 leading-relaxed ${prog.highlight ? 'text-gray-300' : 'text-gray-600'}`}>
                  {prog.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {prog.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <Check className={`h-5 w-5 shrink-0 ${prog.highlight ? 'text-hv-sage' : 'text-hv-forest'}`} />
                      <span className="text-sm">{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link 
                  to="/join"
                  className={`block w-full text-center py-3 rounded-full font-bold transition-colors ${
                    prog.highlight 
                      ? 'bg-hv-sage text-hv-forest hover:bg-white' 
                      : 'bg-hv-forest text-white hover:bg-hv-copper'
                  }`}
                >
                  Choose {prog.title}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
      </div>
    </>
  );
};