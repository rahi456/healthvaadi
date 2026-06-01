import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/ui/Reveal';
import { Leaf, Heart, Activity, ArrowRight } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export const Home: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/1.jpg (1).jpeg" 
            alt="Forest Background" 
            className="w-full h-full object-cover animate-zoom-slow"
          />
          <div className="absolute inset-0 bg-hv-forest/60 mix-blend-multiply"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto text-hv-cream">
            <div className="mb-6 animate-float inline-block">
               <Leaf className="mx-auto h-16 w-16 text-hv-leaf" />
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
              <Reveal delay={0.1} direction="down" width="100%">
                {t('home.hero.title1')}
              </Reveal> 
              <Reveal delay={0.3} direction="up" width="100%">
                <span className="text-hv-leaf italic">{t('home.hero.title2')}</span>
              </Reveal>
            </h1>
            
            <div className="max-w-2xl mx-auto mb-10">
              <Reveal delay={0.5} duration={1}>
                <p className="text-xl md:text-2xl font-light text-gray-200">
                  {t('home.hero.subtitle')}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.7} width="100%">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link 
                  to="/join"
                  className="group relative bg-hv-copper text-white px-8 py-4 rounded-full font-bold text-lg overflow-hidden shadow-lg transition-transform hover:scale-105"
                >
                  <span className="relative z-10 flex items-center">
                    {t('home.hero.cta')} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-hv-clay transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </Link>
                <Link 
                  to="/philosophy"
                  className="group px-8 py-4 rounded-full font-bold text-lg border-2 border-hv-cream text-hv-cream hover:bg-hv-cream hover:text-hv-forest transition-all duration-300"
                >
                  {t('home.philosophy')}
                </Link>
              </div>
            </Reveal>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-hv-cream/50 cursor-pointer" onClick={() => window.scrollTo({top: window.innerHeight, behavior: 'smooth'})}>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-current rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 px-6 bg-hv-cream overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <Reveal direction="right" duration={1} delay={0.2}>
              <div className="relative group">
                <div className="absolute inset-0 bg-hv-sage/20 rounded-[3rem] rotate-6 transform group-hover:rotate-3 transition-transform duration-500"></div>
                <img 
                  src="/images/2.jpg.jpeg" 
                  alt="Meditation" 
                  className="relative z-10 rounded-[3rem] shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </Reveal>
            
            <div className="space-y-6">
              <Reveal direction="left" delay={0.3}>
                <h2 className="font-serif text-4xl md:text-5xl text-hv-forest leading-tight">
                  Not just a treatment.<br/>A <span className="text-hv-sage">Lifestyle Reform.</span>
                </h2>
              </Reveal>
              
              <Reveal direction="left" delay={0.4}>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Healthvadi approaches wellness not by suppressing symptoms, but by reconstructing your daily rhythm (Dinacharya). We focus on the root cause: how you eat, sleep, move, and breathe.
                </p>
              </Reveal>
              
              <ul className="space-y-4 pt-4">
                {[
                  "Personalized Ayurvedic Assessment",
                  "Data-Driven Nutrition Planning",
                  "Community-Led Healing Circles"
                ].map((item, i) => (
                  <Reveal key={i} direction="left" delay={0.5 + (i * 0.1)}>
                    <li className="flex items-center space-x-3 text-hv-forest font-medium p-3 bg-white rounded-xl shadow-sm border border-hv-sand/50 hover:border-hv-sage/50 transition-colors">
                      <div className="h-2 w-2 bg-hv-copper rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
              
              <Reveal direction="left" delay={0.8}>
                <Link to="/system" className="inline-flex items-center text-hv-copper font-bold text-lg hover:text-hv-forest transition-colors group mt-4">
                  Discover The System <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy Section - Redesigned */}
      <section className="py-24 bg-hv-cream text-hv-forest relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-hv-sage/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-hv-copper/10 rounded-full blur-2xl"></div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <Reveal direction="up">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left Side - Main Statement */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 mb-6">
                  <div className="w-8 h-0.5 bg-hv-copper"></div>
                  <span className="text-hv-copper font-medium tracking-widest text-sm uppercase">{t('home.approach')}</span>
                  <div className="w-8 h-0.5 bg-hv-copper"></div>
                </div>
                
                <div className="space-y-4 mb-8">
                  <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                    {t('home.natureDriven')}
                  </h2>
                  <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                    {t('home.disciplineBased')}
                  </h2>
                  <h2 className="font-serif text-4xl md:text-5xl font-bold text-hv-copper leading-tight">
                    {t('home.scienceBacked')}
                  </h2>
                </div>
                
                <div className="space-y-3">
                  <p className="text-lg text-gray-600">
                    Prevention, reversal, and long-term lifestyle correction.
                  </p>
                  <p className="text-xl font-bold text-hv-forest">
                    Not a hospital. Not a shortcut.<br />
                    A revolution in personal health.
                  </p>
                </div>
              </div>
              
              {/* Right Side - Visual Element */}
              <div className="relative">
                <div className="bg-gradient-to-br from-hv-forest/5 to-hv-copper/10 p-12 rounded-[3rem] border border-hv-sage/20">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-hv-sage rounded-full"></div>
                      <p className="text-gray-700">Ancient Wisdom + Modern Science</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-hv-copper rounded-full"></div>
                      <p className="text-gray-700">Personalized Healing Protocols</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-hv-leaf rounded-full"></div>
                      <p className="text-gray-700">Sustainable Lifestyle Changes</p>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-hv-sage/20">
                    <div className="flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-hv-forest/10 rounded-full flex items-center justify-center mb-3">
                          <Leaf className="h-8 w-8 text-hv-forest" />
                        </div>
                        <p className="text-sm text-gray-600 font-medium">Rooted in Nature</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative element */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-hv-copper/20 rounded-full blur-xl"></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Health Philosophy Section */}
      <section className="py-24 bg-hv-forest text-hv-cream relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/1.jpg (1).jpeg" 
            alt="Health Philosophy Background" 
            className="w-full h-full object-cover opacity-40 animate-pulse"
          />
          <div className="absolute inset-0 bg-hv-forest/60"></div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-hv-sage/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-hv-copper/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 animate-bounce"></div>
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-hv-leaf/5 rounded-full blur-xl animate-spin-slow"></div>
        
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <Reveal direction="up">
            <div className="text-center mb-16">
              <h3 className="font-serif text-3xl md:text-4xl mb-6 animate-pulse">Health Is Not a Treatment. It Is a Way of Living.</h3>
              <div className="w-24 h-1 bg-hv-sage mx-auto rounded-full animate-pulse"></div>
            </div>
          </Reveal>
          
          <Reveal direction="up" delay={0.2}>
            <div className="text-center mb-12">
              <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto animate-fade-in">
                Healthvadi exists because modern healthcare has reduced health to numbers, reports, and lifelong dependency. 
                We believe health is built daily through discipline, alignment with nature, and understanding one's own body.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Reveal direction="left" delay={0.3}>
              <div className="bg-gradient-to-br from-hv-sage/30 to-hv-sage/10 backdrop-blur-md border-2 border-hv-sage p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-500 animate-slide-in-left">
                <h4 className="font-serif text-2xl md:text-3xl mb-4 text-white font-bold">We Do Not Chase Symptoms.</h4>
                <p className="text-xl md:text-2xl text-hv-cream font-bold">We correct systems.</p>
              </div>
            </Reveal>
            <Reveal direction="right" delay={0.4}>
              <div className="bg-gradient-to-br from-hv-copper/30 to-hv-copper/10 backdrop-blur-md border-2 border-hv-copper p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-500 animate-slide-in-right">
                <h4 className="font-serif text-2xl md:text-3xl mb-4 text-white font-bold">We Do Not Promise Instant Cures.</h4>
                <p className="text-xl md:text-2xl text-hv-cream font-bold">We build lasting health.</p>
              </div>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.5}>
            <div className="bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-lg p-16 rounded-[3rem] text-center border-2 border-white/40 shadow-2xl transform hover:scale-[1.02] transition-all duration-700 animate-float">
              <h4 className="font-serif text-3xl md:text-4xl mb-8 text-white font-bold animate-pulse">The Healthvadi Promise</h4>
              <div className="space-y-4 mb-8">
                <p className="text-xl md:text-2xl leading-relaxed text-white font-medium animate-fade-in-up">
                  We promise to guide you, not just treat you.
                </p>
                <p className="text-xl md:text-2xl leading-relaxed text-white font-medium animate-fade-in-up delay-200">
                  To educate you, not confuse you.
                </p>
                <p className="text-xl md:text-2xl leading-relaxed text-white font-medium animate-fade-in-up delay-400">
                  To walk with you from illness to wellness, and from wellness to vitality.
                </p>
              </div>
              <div className="border-t-2 border-white/50 pt-8">
                <p className="text-3xl md:text-4xl font-black text-white mb-4 animate-pulse">
                  Healthvadi is not about managing disease.
                </p>
                <p className="text-3xl md:text-4xl font-black text-hv-sand animate-bounce">
                  It is about restoring balance.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-hv-cream text-hv-forest">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal direction="up">
            <h3 className="font-serif text-3xl md:text-4xl mb-6">Health Is a Decision</h3>
            <p className="text-xl text-gray-600 mb-8">
              You can postpone it.<br />
              Or you can take responsibility for it.
            </p>
            <Link 
              to="/join" 
              className="inline-flex items-center bg-hv-forest text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-hv-copper transition-colors group"
            >
              Take Responsibility Today <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="py-24 bg-hv-forest text-hv-cream relative overflow-hidden">
        {/* Enhanced Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-hv-sage/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-hv-copper/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-hv-leaf/5 rounded-full blur-2xl animate-float"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
           <Reveal direction="up">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-hv-sage animate-pulse"></div>
                <span className="text-hv-sage font-medium tracking-widest text-sm uppercase animate-pulse">Core Principles</span>
                <div className="w-8 h-0.5 bg-hv-sage animate-pulse"></div>
              </div>
              <h2 className="font-serif text-5xl md:text-6xl mb-6 bg-gradient-to-r from-hv-cream to-hv-sage bg-clip-text text-transparent">
                The Triad of Health
              </h2>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Three pillars that form the foundation of transformative wellness
              </p>
              <div className="mt-6 flex justify-center gap-8">
                <div className="w-2 h-2 bg-hv-sage rounded-full animate-bounce delay-0"></div>
                <div className="w-2 h-2 bg-hv-copper rounded-full animate-bounce delay-150"></div>
                <div className="w-2 h-2 bg-hv-leaf rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
           </Reveal>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {[
                { 
                  icon: <Leaf size={32} />, 
                  title: "Nature + Science", 
                  text: "We integrate the timeless wisdom of herbs and natural therapies with modern diagnostic markers to create holistic healing protocols.",
                  color: "text-hv-leaf",
                  bg: "bg-gradient-to-br from-hv-sage/20 to-hv-leaf/10",
                  borderColor: "border-hv-sage/30",
                  hoverBg: "hover:bg-gradient-to-br hover:from-hv-sage/30 hover:to-hv-leaf/20",
                  delay: 0.2,
                  accent: "bg-hv-sage"
                },
                { 
                  icon: <Heart size={32} />, 
                  title: "Lifestyle Correction", 
                  text: "Reversing chronic conditions like diabetes and hypertension by fixing the daily biological clock and restoring natural rhythms.",
                  color: "text-hv-copper",
                  bg: "bg-gradient-to-br from-hv-copper/20 to-hv-clay/10",
                  borderColor: "border-hv-copper/30",
                  hoverBg: "hover:bg-gradient-to-br hover:from-hv-copper/30 hover:to-hv-clay/20",
                  delay: 0.4,
                  accent: "bg-hv-copper"
                },
                { 
                  icon: <Activity size={32} />, 
                  title: "Disciplined Journey", 
                  text: "Health is not a destination but a daily practice. Our structured programs ensure you stay on the path with consistency and support.",
                  color: "text-hv-leaf",
                  bg: "bg-gradient-to-br from-hv-leaf/20 to-hv-sage/10",
                  borderColor: "border-hv-leaf/30",
                  hoverBg: "hover:bg-gradient-to-br hover:from-hv-leaf/30 hover:to-hv-sage/20",
                  delay: 0.6,
                  accent: "bg-hv-leaf"
                }
              ].map((card, idx) => (
                <Reveal key={idx} delay={card.delay} direction="up" className="h-full">
                  <div className={`group relative bg-hv-forest ${card.borderColor} border p-8 rounded-3xl ${card.hoverBg} transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl h-full flex flex-col overflow-hidden`}>
                    {/* Animated background pattern */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent"></div>
                    </div>
                    
                    {/* Floating accent line */}
                    <div className={`absolute top-0 left-0 w-full h-1 ${card.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
                    
                    {/* Icon container with enhanced animation */}
                    <div className={`relative ${card.bg} w-20 h-20 rounded-2xl flex items-center justify-center mb-8 ${card.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <div className="absolute inset-0 bg-white/10 rounded-2xl animate-pulse"></div>
                      {card.icon}
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex-1">
                      <h3 className={`font-serif text-2xl md:text-3xl mb-4 ${card.color} group-hover:scale-105 transition-transform duration-300`}>
                        {card.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed text-sm md:text-base group-hover:text-white/90 transition-colors duration-300">
                        {card.text}
                      </p>
                    </div>
                    
                    {/* Interactive hover element */}
                    <div className="mt-6 flex items-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className={`w-6 h-0.5 ${card.accent} rounded-full transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300`}></div>
                      <span className={`ml-2 text-xs font-medium ${card.color} uppercase tracking-wider`}>Explore</span>
                    </div>
                    
                    {/* Corner decoration */}
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-t-2 border-r-2 border-hv-sage/30 transform rotate-45 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </Reveal>
              ))}
           </div>

           {/* Bottom animated element */}
           <Reveal delay={0.8} direction="up">
             <div className="mt-20 text-center">
               <div className="inline-flex items-center gap-4 px-8 py-4 bg-hv-sage/10 border border-hv-sage/30 rounded-full backdrop-blur-sm">
                 <div className="flex gap-2">
                   <div className="w-2 h-2 bg-hv-sage rounded-full animate-pulse"></div>
                   <div className="w-2 h-2 bg-hv-copper rounded-full animate-pulse delay-150"></div>
                   <div className="w-2 h-2 bg-hv-leaf rounded-full animate-pulse delay-300"></div>
                 </div>
                 <span className="text-hv-cream font-medium">Balanced • Integrated • Transformative</span>
                 <div className="flex gap-2">
                   <div className="w-2 h-2 bg-hv-leaf rounded-full animate-pulse delay-300"></div>
                   <div className="w-2 h-2 bg-hv-copper rounded-full animate-pulse delay-150"></div>
                   <div className="w-2 h-2 bg-hv-sage rounded-full animate-pulse"></div>
                 </div>
               </div>
             </div>
           </Reveal>
        </div>
      </section>
    </div>
  );
};