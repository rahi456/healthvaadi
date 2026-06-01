import React, { useState, useEffect } from 'react';
import { Reveal } from '../components/ui/Reveal';
import { ArrowRight, CheckCircle, Phone, Mail, Calendar, MessageSquare, Users, Heart, Sparkles } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export const Join: React.FC = () => {

  const { t } = useTranslation();
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [activeForm, setActiveForm] = useState<'contact' | 'booking'>('contact');
  const [floatingElements, setFloatingElements] = useState<number[]>([]);

  useEffect(() => {
    // Generate random floating elements
    const elements = Array.from({ length: 6 }, (_, i) => i);
    setFloatingElements(elements);
  }, []);

  const [contactForm, setContactForm] = useState({
    name: '',
    mobile_no: '',
    email_id: '',
    message: ''
  });

  const [bookingForm, setBookingForm] = useState({
    full_name: '',
    mobile_no: '',
    email_id: '',
    age: '',
    city_location: '',
    primary_health_concern: 'General Wellness',
    consultation_type: 'In-Person (Healthvadi Centre)',
    gender: '',
    current_weight: '',
    existing_medical_condition: 'None',
    taking_medication: 'No',
    additional_notes: ''
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/contacts/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:      contactForm.name,
          mobile_no: contactForm.mobile_no,
          email_id:  contactForm.email_id,
          message:   contactForm.message,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setContactSubmitted(true);
      setContactForm({ name: '', mobile_no: '', email_id: '', message: '' });
    } catch (error: any) {
      console.error('Contact form error:', error);
      alert('Message send karne mein error aayi. Please baad mein try karein.');
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/bookings/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:                         bookingForm.full_name,
          mobile_no:                    bookingForm.mobile_no,
          email_id:                     bookingForm.email_id,
          age:                          bookingForm.age ? Number(bookingForm.age) : null,
          city_location:                bookingForm.city_location,
          primary_health_concern:       bookingForm.primary_health_concern,
          preferred_consultation_type:  bookingForm.consultation_type,
          gender:                       bookingForm.gender || null,
          current_weight:               bookingForm.current_weight || null,
          existing_medical_condition:   bookingForm.existing_medical_condition,
          currently_taking_medication:  bookingForm.taking_medication,
          additional_notes:             bookingForm.additional_notes,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setBookingSubmitted(true);
      setBookingForm({
        full_name: '',
        mobile_no: '',
        email_id: '',
        age: '',
        city_location: '',
        primary_health_concern: 'General Wellness',
        consultation_type: 'In-Person (Healthvadi Centre)',
        gender: '',
        current_weight: '',
        existing_medical_condition: 'None',
        taking_medication: 'No',
        additional_notes: ''
      });
    } catch (error: any) {
      console.error('Booking form error:', error);
      alert('Booking send karne mein error aayi. Please baad mein try karein.');
    }
  };

  const resetForms = () => {
    setContactSubmitted(false);
    setBookingSubmitted(false);
    setContactForm({ name: '', mobile_no: '', email_id: '', message: '' });
    setBookingForm({ 
      full_name: '', 
      mobile_no: '', 
      age: '', 
      city_location: '', 
      primary_health_concern: 'General Wellness', 
      consultation_type: 'In-Person (Healthvadi Centre)', 
      gender: '', 
      current_weight: '', 
      existing_medical_condition: 'None', 
      taking_medication: 'No', 
      additional_notes: '' 
    });
  };

  if (contactSubmitted || bookingSubmitted) {

    return (

      <div className="min-h-screen bg-hv-cream flex items-center justify-center pt-20">

        <Reveal>

          <div className="bg-white p-12 rounded-[2rem] shadow-xl text-center max-w-lg mx-4">

            <div className="bg-hv-sage/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-hv-forest" />
            </div>

            <h2 className="font-serif text-3xl text-hv-forest mb-4">

              {contactSubmitted ? 'Message Sent!' : 'Booking Confirmed!'}

            </h2>

            <p className="text-gray-600 mb-8">

              {contactSubmitted
                ? 'Your message has been sent successfully. Our team will get back to you within 24 hours.'
                : 'Your booking has been confirmed. We will send you the details shortly.'}

            </p>

            <button
              onClick={resetForms}
              className="text-hv-copper font-bold hover:underline"
            >
              Back to Forms
            </button>

          </div>

        </Reveal>

      </div>

    );

  }

  return (

    <>

      {/* BANNER */}

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        
        {/* Animated Background Elements */}
        {floatingElements.map((index) => (
          <div
            key={index}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${index * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            {index % 3 === 0 && <Sparkles className="h-8 w-8 text-hv-sage/30 animate-bounce" />}
            {index % 3 === 1 && <Heart className="h-6 w-6 text-hv-copper/30 animate-pulse" />}
            {index % 3 === 2 && <Users className="h-7 w-7 text-hv-leaf/30 animate-bounce" />}
          </div>
        ))}

        <div className="absolute inset-0 z-0">
          <img
            src="/images/6.jpg (1).jpeg"
            alt="Join Healthvadi"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <Reveal direction="down">
            {/* <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-hv-sage/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6">
                <Sparkles className="h-5 w-5 text-hv-sage animate-pulse" />
                <span className="text-hv-sage font-medium">Begin Your Wellness Journey</span>
              </div>
            </div> */}
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-fade-in-up">
              {t('home.title')}
            </h1>
            <p className="text-xl md:text-2xl font-light text-gray-200 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Users className="h-5 w-5" />
                <span>500+ Warriors</span>
              </div>
              <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Heart className="h-5 w-5" />
                <span>Personalized Care</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>


      {/* PAGE */}

      <div className="bg-hv-cream min-h-screen pt-28 pb-20">

        <div className="max-w-7xl mx-auto px-4">


          {/* TABS */}

          <Reveal>
            <div className="flex justify-center mb-12">
              <div className="bg-white rounded-2xl shadow-lg p-2 inline-flex relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-hv-sage/10 to-hv-copper/10 animate-pulse"></div>
                <div 
                  className={`absolute top-2 bottom-2 bg-hv-forest rounded-xl transition-all duration-500 ease-out ${
                    activeForm === 'contact' ? 'left-2 w-[calc(50%-4px)]' : 'left-[calc(50%+4px)] w-[calc(50%-4px)]'
                  }`}></div>
                
                <button
                  onClick={() => setActiveForm('contact')}
                  className={`relative z-10 px-8 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 ${
                    activeForm === 'contact'
                      ? 'text-white'
                      : 'text-gray-600 hover:text-hv-forest'
                  }`}
                >
                  <MessageSquare className={`h-5 w-5 transition-transform duration-300 ${activeForm === 'contact' ? 'scale-110' : ''}`} />
                  <span className="font-medium">Contact Form</span>
                </button>

                <button
                  onClick={() => setActiveForm('booking')}
                  className={`relative z-10 px-8 py-3 rounded-xl flex items-center space-x-2 transition-all duration-300 ${
                    activeForm === 'booking'
                      ? 'text-white'
                      : 'text-gray-600 hover:text-hv-forest'
                  }`}
                >
                  <Calendar className={`h-5 w-5 transition-transform duration-300 ${activeForm === 'booking' ? 'scale-110' : ''}`} />
                  <span className="font-medium">Booking Form</span>
                </button>
              </div>
            </div>
          </Reveal>


          {/* LAYOUT */}

          <div className="flex flex-col lg:flex-row gap-16">


            {/* LEFT */}

            <div className="lg:w-1/3">

              <Reveal>
                <div className="relative">
                  <h1 className="font-serif text-5xl text-hv-forest mb-6 relative">
                    {activeForm === 'contact'
                      ? t('join.getTouch')
                      : t('join.bookConsultation')}
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-hv-sage to-hv-copper animate-pulse"></div>
                  </h1>
                  
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {activeForm === 'contact'
                      ? t('join.contactDescription')
                      : t('join.bookingDescription')}
                  </p>
                </div>

                <div className="bg-hv-forest text-white p-8 rounded-3xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-hv-sage/20 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-hv-copper/20 rounded-full -ml-12 -mb-12 group-hover:scale-150 transition-transform duration-700"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl mb-4 flex items-center">
                      {t('join.contactInfo')}
                      <Sparkles className="ml-2 h-5 w-5 text-hv-sage animate-pulse" />
                    </h3>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                        <div className="p-2 bg-white/10 rounded-lg group-hover/item:bg-white/20 transition-colors">
                          <Phone size={18} />
                        </div>
                        <span>+91 7065111888</span>
                      </div>

                      <div className="flex items-center gap-3 group/item hover:translate-x-1 transition-transform duration-200">
                        <div className="p-2 bg-white/10 rounded-lg group-hover/item:bg-white/20 transition-colors">
                          <Mail size={18} />
                        </div>
                        <span>Info@healthvadi.com</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Image Section */}
                <div className="mt-8 relative group overflow-hidden rounded-2xl shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-t from-hv-forest/60 to-transparent z-10"></div>
                  <img 
                    src="/images/16.jpg.jpeg" 
                    alt="Healthvadi Consultation" 
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-20">
                    <p className="text-white font-serif text-xl font-bold text-center px-4 transform transition-transform duration-500 group-hover:scale-110">
                      Join our community of<br />wellness warriors
                    </p>
                  </div>
                  <div className="absolute top-4 right-4 z-30">
                    <div className="bg-hv-copper text-white px-3 py-1 rounded-full text-sm font-medium animate-bounce">
                      Join Now
                    </div>
                  </div>
                </div>

              </Reveal>

            </div>


            {/* RIGHT FORM */}

            <div className="lg:w-2/3 w-full">

              {/* CONTACT FORM */}

              {activeForm === 'contact' && (

                <form
                  onSubmit={handleContactSubmit}
                  className="bg-white p-10 rounded-[2.5rem] shadow-xl border relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-hv-sage/5 rounded-full -mr-32 -mt-32 group-hover:scale-150 transition-transform duration-700"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-2xl text-hv-forest mb-6 flex items-center">
                      <div className="p-2 bg-hv-sage/10 rounded-lg mr-3 group-hover:rotate-12 transition-transform duration-300">
                        <MessageSquare className="text-hv-sage" />
                      </div>
                      Contact Form
                    </h3>

                    <div className="space-y-5">

                      <div className="group/input">
                        <input
                          required
                          placeholder={t('placeholder.name')}
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              name: e.target.value
                            })
                          }
                          className="w-full border rounded-xl px-4 py-3 transition-all duration-300 group-hover/input:border-hv-sage focus:border-hv-sage focus:ring-2 focus:ring-hv-sage/20"
                        />
                        <div className="h-0.5 bg-gradient-to-r from-hv-sage to-hv-copper scale-x-0 group-hover/input:scale-x-100 transition-transform duration-300"></div>
                      </div>

                      <div className="group/input">
                        <input
                          required
                          placeholder={t('placeholder.mobile')}
                          value={contactForm.mobile_no}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              mobile_no: e.target.value
                            })
                          }
                          className="w-full border rounded-xl px-4 py-3 transition-all duration-300 group-hover/input:border-hv-sage focus:border-hv-sage focus:ring-2 focus:ring-hv-sage/20"
                        />
                        <div className="h-0.5 bg-gradient-to-r from-hv-sage to-hv-copper scale-x-0 group-hover/input:scale-x-100 transition-transform duration-300"></div>
                      </div>

                      <div className="group/input">
                        <input
                          required
                          placeholder={t('placeholder.email')}
                          value={contactForm.email_id}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              email_id: e.target.value
                            })
                          }
                          className="w-full border rounded-xl px-4 py-3 transition-all duration-300 group-hover/input:border-hv-sage focus:border-hv-sage focus:ring-2 focus:ring-hv-sage/20"
                        />
                        <div className="h-0.5 bg-gradient-to-r from-hv-sage to-hv-copper scale-x-0 group-hover/input:scale-x-100 transition-transform duration-300"></div>
                      </div>

                      <div className="group/input">
                        <textarea
                          required
                          rows={4}
                          placeholder={t('placeholder.message')}
                          value={contactForm.message}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              message: e.target.value
                            })
                          }
                          className="w-full border rounded-xl px-4 py-3 resize-none transition-all duration-300 group-hover/input:border-hv-sage focus:border-hv-sage focus:ring-2 focus:ring-hv-sage/20"
                        />
                        <div className="h-0.5 bg-gradient-to-r from-hv-sage to-hv-copper scale-x-0 group-hover/input:scale-x-100 transition-transform duration-300"></div>
                      </div>

                      <button className="w-full bg-hv-copper text-white py-4 rounded-xl flex items-center justify-center group/btn hover:bg-hv-forest transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl">
                        <span className="mr-2">{t('join.sendMessage')}</span>
                        <ArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </button>

                    </div>
                  </div>

                </form>

              )}


              {/* BOOKING FORM */}

              {activeForm === 'booking' && (

                <form
                  onSubmit={handleBookingSubmit}
                  className="bg-white p-10 rounded-[2.5rem] shadow-xl border"
                >

                  <h3 className="text-2xl text-hv-forest mb-6 flex items-center">

                    <Calendar className="mr-2" />
                    Booking Form

                  </h3>

                  <div className="space-y-5">

                    {/* 1. Full Name */}
                    <input
                      required
                      placeholder="Full Name"
                      value={bookingForm.full_name}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          full_name: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* Email ID */}
                    <input
                      required
                      type="email"
                      placeholder="Email ID"
                      value={bookingForm.email_id}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          email_id: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* 2. Mobile Number */}
                    <input
                      required
                      placeholder="Mobile Number"
                      value={bookingForm.mobile_no}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          mobile_no: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* 3. Age */}
                    <input
                      required
                      type="number"
                      placeholder="Age"
                      value={bookingForm.age}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          age: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* 4. City / Location */}
                    <input
                      required
                      placeholder="City / Location"
                      value={bookingForm.city_location}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          city_location: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* 5. Primary Health Concern */}
                    <select
                      value={bookingForm.primary_health_concern}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          primary_health_concern: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    >
                      <option>Diabetes / Blood Sugar</option>
                      <option>Weight Management</option>
                      <option>Cholesterol / Heart Health</option>
                      <option>Kidney Health</option>
                      <option>Digestive Issues</option>
                      <option>Stress / Sleep Issues</option>
                      <option>General Wellness</option>
                      <option>Other</option>
                    </select>

                    {/* 6. Preferred Consultation Type */}
                    <select
                      value={bookingForm.consultation_type}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          consultation_type: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    >
                      <option>In-Person (Healthvadi Centre)</option>
                      <option>Online Consultation</option>
                    </select>

                    {/* 8. Gender */}
                    <select
                      value={bookingForm.gender}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          gender: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    >
                      <option value="">Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>

                    {/* 9. Current Weight (kg) */}
                    <input
                      required
                      type="number"
                      placeholder="Current Weight (kg)"
                      value={bookingForm.current_weight}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          current_weight: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    {/* 10. Existing Medical Condition */}
                    <select
                      value={bookingForm.existing_medical_condition}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          existing_medical_condition: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    >
                      <option>Diabetes</option>
                      <option>BP</option>
                      <option>Thyroid</option>
                      <option>Kidney</option>
                      <option>None</option>
                      <option>Other</option>
                    </select>

                    {/* 11. Are you currently taking medication? */}
                    <select
                      value={bookingForm.taking_medication}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          taking_medication: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    >
                      <option>Yes</option>
                      <option>No</option>
                    </select>

                    {/* 12. Additional Notes */}
                    <textarea
                      rows={4}
                      placeholder="Briefly describe your health concern or goals."
                      value={bookingForm.additional_notes}
                      onChange={(e) =>
                        setBookingForm({
                          ...bookingForm,
                          additional_notes: e.target.value
                        })
                      }
                      className="w-full border rounded-xl px-4 py-3"
                    />

                    <button className="w-full bg-hv-copper text-white py-4 rounded-xl flex items-center justify-center group/btn hover:bg-hv-forest transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl">
                      <span className="mr-2">Book Consultation</span>
                      <ArrowRight className="group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>

                  </div>

                </form>

              )}

            </div>

          </div>

        </div>

      </div>

    </>

  );

};