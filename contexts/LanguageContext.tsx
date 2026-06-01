import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation keys and their translations
const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.philosophy': 'Philosophy',
    'nav.system': 'The System',
    'nav.programs': 'Programs',
    'nav.centre': 'Centre',
    'nav.join': 'Join',
    'nav.startJourney': 'Start Journey',
    'nav.language': 'Language',
    
    // Home Page
    'home.title': 'Begin Your Wellness Journey',
    'home.subtitle': 'Integrating Ayurveda, Naturopathy, and Modern Science for personalized health solutions.',
    'home.cta': 'Start Your Journey',
    'home.hero.title1': 'Reclaim Your',
    'home.hero.title2': 'Vitality',
    'home.hero.subtitle': 'A holistic ecosystem blending ancient Ayurvedic wisdom with modern physiological science.',
    'home.hero.cta': 'Join the Revolution',
    'home.philosophy': 'Our Philosophy',
    'home.approach': 'Our Approach',
    'home.approach.title': 'Ancient Wisdom, Modern Science',
    'home.approach.subtitle': 'We bridge the gap between traditional Ayurvedic principles and contemporary medical research.',
    'home.natureDriven': 'Nature-Driven.',
    'home.disciplineBased': 'Discipline-Based.',
    'home.scienceBacked': 'Science-Backed.',
    
    // Join Page
    'join.getTouch': 'Get in Touch',
    'join.bookConsultation': 'Book Your Consultation',
    'join.contactDescription': 'Have questions about our programs? Send us a message.',
    'join.bookingDescription': 'Book your consultation with our health experts.',
    'join.contactForm': 'Contact Form',
    'join.bookingForm': 'Booking Form',
    'join.contactInfo': 'Contact Information',
    'join.fullName': 'Full Name',
    'join.mobileNumber': 'Mobile Number',
    'join.emailId': 'Email ID',
    'join.message': 'Message',
    'join.age': 'Age',
    'join.cityLocation': 'City / Location',
    'join.primaryHealthConcern': 'Primary Health Concern',
    'join.consultationType': 'Preferred Consultation Type',
    'join.gender': 'Gender',
    'join.currentWeight': 'Current Weight (kg)',
    'join.existingMedicalCondition': 'Existing Medical Condition',
    'join.takingMedication': 'Are you currently taking medication?',
    'join.additionalNotes': 'Additional Notes',
    'join.sendMessage': 'Send Message',
    'join.bookConsultationBtn': 'Book Consultation',
    
    // Health Concerns
    'health.diabetes': 'Diabetes / Blood Sugar',
    'health.weightManagement': 'Weight Management',
    'health.cholesterol': 'Cholesterol / Heart Health',
    'health.kidneyHealth': 'Kidney Health',
    'health.digestiveIssues': 'Digestive Issues',
    'health.stressSleep': 'Stress / Sleep Issues',
    'health.generalWellness': 'General Wellness',
    'health.other': 'Other',
    
    // Consultation Types
    'consultation.inPerson': 'In-Person (Healthvadi Centre)',
    'consultation.online': 'Online Consultation',
    
    // Medical Conditions
    'medical.diabetes': 'Diabetes',
    'medical.bp': 'BP',
    'medical.thyroid': 'Thyroid',
    'medical.kidney': 'Kidney',
    'medical.none': 'None',
    'medical.other': 'Other',
    
    // Gender Options
    'gender.select': 'Select Gender',
    'gender.male': 'Male',
    'gender.female': 'Female',
    'gender.other': 'Other',
    
    // Yes/No
    'yes': 'Yes',
    'no': 'No',
    
    // Form Placeholders
    'placeholder.name': 'Full Name',
    'placeholder.mobile': 'Mobile Number',
    'placeholder.email': 'Email ID',
    'placeholder.message': 'Message',
    'placeholder.age': 'Age',
    'placeholder.city': 'City / Location',
    'placeholder.weight': 'Current Weight (kg)',
    'placeholder.notes': 'Briefly describe your health concern or goals.',
    
    // Success Messages
    'success.contactTitle': 'Thank You for Contacting Us!',
    'success.contactMessage': 'We have received your message and will get back to you within 24 hours.',
    'success.bookingTitle': 'Consultation Booked Successfully!',
    'success.bookingMessage': 'Your consultation has been booked. We will contact you soon to confirm the details.',
    'success.backToHome': 'Back to Home',
    
    // Footer
    'footer.explore': 'Explore',
    'footer.contact': 'Contact',
    'footer.legal': 'Legal',
    'footer.privacyPolicy': 'Privacy Policy',
    'footer.termsConditions': 'Terms & Conditions',
    'footer.refundPolicy': 'Refund Policy',
    'footer.disclaimer': 'Disclaimer',
    'footer.copyright': 'Designed for Healthvadi',
    'footer.brandDescription': 'Nature-driven, discipline-based wellness. Integrating Ayurveda, Naturopathy, and Modern Science for personalized health solutions.',
    'footer.philosophy': 'Philosophy',
    'footer.system': 'The 11 Pillars',
    'footer.programs': 'Our Programs',
    'footer.centre': 'Wellness Centre',
    'footer.join': 'Join Movement',
    
    // Philosophy Page
    'philosophy.title': 'Our Philosophy',
    'philosophy.subtitle': 'Healthvadi is not just a brand; it is a global health philosophy born in India.',
    'philosophy.description': 'We operate at the intersection of ancient wisdom and modern physiology.',
    'philosophy.tenet1Title': 'Ancient Wisdom',
    'philosophy.tenet1Desc': 'Drawing from thousands of years of Ayurvedic knowledge, we honor the timeless principles of natural healing.',
    'philosophy.tenet2Title': 'Modern Science',
    'philosophy.tenet2Desc': 'We integrate contemporary medical research and physiological understanding to validate and enhance traditional practices.',
    'philosophy.tenet3Title': 'Personalized Care',
    'philosophy.tenet3Desc': 'Every individual is unique. We create personalized wellness plans based on your specific needs and constitution.',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.philosophy': 'दर्शन',
    'nav.system': 'प्रणाली',
    'nav.programs': 'कार्यक्रम',
    'nav.centre': 'केंद्र',
    'nav.join': 'जुड़ें',
    'nav.startJourney': 'यात्रा शुरू करें',
    'nav.language': 'भाषा',
    
    // Home Page
    'home.title': 'अपनी स्वास्थ्य यात्रा शुरू करें',
    'home.subtitle': 'व्यक्तिगत स्वास्थ्य समाधान के लिए आयुर्वेद, प्राकृतिक चिकित्सा, और आधुनिक विज्ञान का एकीकरण।',
    'home.cta': 'अपनी यात्रा शुरू करें',
    'home.hero.title1': 'अपनी वापस पाएं',
    'home.hero.title2': 'जीवन शक्ति',
    'home.hero.subtitle': 'प्राचीन आयुर्वेदिक ज्ञान और आधुनिक शारीरिक विज्ञान के मिश्रण वाला एक समग्र पारिस्थितिकी तंत्र।',
    'home.hero.cta': 'क्रांति में शामिल हों',
    'home.philosophy': 'हमारा दर्शन',
    'home.approach': 'हमारा दृष्टिकोण',
    'home.approach.title': 'प्राचीन ज्ञान, आधुनिक विज्ञान',
    'home.approach.subtitle': 'हम पारंपरिक आयुर्वेदिक सिद्धांतों और समकालीन चिकित्सा अनुसंधान के बीच की खाई को पाटते हैं।',
    'home.natureDriven': 'प्रकृति-चालित।',
    'home.disciplineBased': 'अनुशासन-आधारित।',
    'home.scienceBacked': 'विज्ञान-समर्थित।',
    
    // Join Page
    'join.getTouch': 'संपर्क करें',
    'join.bookConsultation': 'परामर्श बुक करें',
    'join.contactDescription': 'हमारे कार्यक्रमों के बारे में प्रश्न? हमें संदेश भेजें।',
    'join.bookingDescription': 'हमारे स्वास्थ्य विशेषज्ञों के साथ परामर्श बुक करें।',
    'join.contactForm': 'संपर्क फॉर्म',
    'join.bookingForm': 'बुकिंग फॉर्म',
    'join.contactInfo': 'संपर्क जानकारी',
    'join.fullName': 'पूरा नाम',
    'join.mobileNumber': 'मोबाइल नंबर',
    'join.emailId': 'ईमेल आईडी',
    'join.message': 'संदेश',
    'join.age': 'आयु',
    'join.cityLocation': 'शहर / स्थान',
    'join.primaryHealthConcern': 'प्राथमिक स्वास्थ्य चिंता',
    'join.consultationType': 'पसंदीदा परामर्श प्रकार',
    'join.gender': 'लिंग',
    'join.currentWeight': 'वर्तमान वजन (किग्रा)',
    'join.existingMedicalCondition': 'मौजूदा चिकित्सा स्थिति',
    'join.takingMedication': 'क्या आप वर्तमान में दवा ले रहे हैं?',
    'join.additionalNotes': 'अतिरिक्त नोट्स',
    'join.sendMessage': 'संदेश भेजें',
    'join.bookConsultationBtn': 'परामर्श बुक करें',
    
    // Health Concerns
    'health.diabetes': 'मधुमेह / रक्त शर्करा',
    'health.weightManagement': 'वजन प्रबंधन',
    'health.cholesterol': 'कोलेस्ट्रॉल / हृदय स्वास्थ्य',
    'health.kidneyHealth': 'गुर्दे स्वास्थ्य',
    'health.digestiveIssues': 'पाचन समस्याएं',
    'health.stressSleep': 'तनाव / नींद समस्याएं',
    'health.generalWellness': 'सामान्य स्वास्थ्य',
    'health.other': 'अन्य',
    
    // Consultation Types
    'consultation.inPerson': 'व्यक्तिगत (हेल्थवाडी केंद्र)',
    'consultation.online': 'ऑनलाइन परामर्श',
    
    // Medical Conditions
    'medical.diabetes': 'मधुमेह',
    'medical.bp': 'बीपी',
    'medical.thyroid': 'थायरॉयड',
    'medical.kidney': 'गुर्दे',
    'medical.none': 'कोई नहीं',
    'medical.other': 'अन्य',
    
    // Gender Options
    'gender.select': 'लिंग चुनें',
    'gender.male': 'पुरुष',
    'gender.female': 'महिला',
    'gender.other': 'अन्य',
    
    // Yes/No
    'yes': 'हाँ',
    'no': 'नहीं',
    
    // Form Placeholders
    'placeholder.name': 'पूरा नाम',
    'placeholder.mobile': 'मोबाइल नंबर',
    'placeholder.email': 'ईमेल आईडी',
    'placeholder.message': 'संदेश',
    'placeholder.age': 'आयु',
    'placeholder.city': 'शहर / स्थान',
    'placeholder.weight': 'वर्तमान वजन (किग्रा)',
    'placeholder.notes': 'अपनी स्वास्थ्य चिंता या लक्ष्यों का संक्षेप में वर्णन करें।',
    
    // Success Messages
    'success.contactTitle': 'संपर्क करने के लिए धन्यवाद!',
    'success.contactMessage': 'हमें आपका संदेश मिल गया है और हम 24 घंटों के भीतर आपसे संपर्क करेंगे।',
    'success.bookingTitle': 'परामर्श सफलतापूर्वक बुक हो गया!',
    'success.bookingMessage': 'आपका परामर्श बुक हो गया है। विवरण की पुष्टि के लिए हम जल्द ही आपसे संपर्क करेंगे।',
    'success.backToHome': 'होम पर वापस',
    
    // Footer
    'footer.explore': 'अन्वेषण करें',
    'footer.contact': 'संपर्क',
    'footer.legal': 'कानूनी',
    'footer.privacyPolicy': 'गोपनीयता नीति',
    'footer.termsConditions': 'नियम और शर्तें',
    'footer.refundPolicy': 'धनवापसी नीति',
    'footer.disclaimer': 'अस्वीकरण',
    'footer.copyright': 'हेल्थवाडी के लिए डिज़ाइन किया गया',
    'footer.brandDescription': 'प्रकृति-चालित, अनुशासन-आधारित स्वास्थ्य। व्यक्तिगत स्वास्थ्य समाधान के लिए आयुर्वेद, प्राकृतिक चिकित्सा, और आधुनिक विज्ञान का एकीकरण।',
    'footer.philosophy': 'दर्शन',
    'footer.system': '11 स्तंभ',
    'footer.programs': 'हमारे कार्यक्रम',
    'footer.centre': 'स्वास्थ्य केंद्र',
    'footer.join': 'आंदोलन में शामिल हों',
    
    // Philosophy Page
    'philosophy.title': 'हमारा दर्शन',
    'philosophy.subtitle': 'हेल्थवाडी केवल एक ब्रांड नहीं है; यह भारत में जन्मी एक वैश्विक स्वास्थ्य दर्शन है।',
    'philosophy.description': 'हम प्राचीन ज्ञान और आधुनिक शरीर विज्ञान के चौराहे पर काम करते हैं।',
    'philosophy.tenet1Title': 'प्राचीन ज्ञान',
    'philosophy.tenet1Desc': 'हजारों वर्षों के आयुर्वेदिक ज्ञान से, हम प्राकृतिक चिकित्सा के अविनाशीय सिद्धांतों का सम्मान करते हैं।',
    'philosophy.tenet2Title': 'आधुनिक विज्ञान',
    'philosophy.tenet2Desc': 'हम पारंपरिक प्रथाओं को मान्य करने और बढ़ाने के लिए समकालीन चिकित्सा अनुसंधान और शारीरिक समझ को एकीकृत करते हैं।',
    'philosophy.tenet3Title': 'व्यक्तिगत देखभाल',
    'philosophy.tenet3Desc': 'प्रत्येक व्यक्ति अद्वितीय है। हम आपकी विशिष्ट आवश्यकताओं और संविधान के आधार पर व्यक्तिगत स्वास्थ्य योजनाएं बनाते हैं।',
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
