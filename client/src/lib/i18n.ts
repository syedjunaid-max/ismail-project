import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// In a real app, these would be separate JSON files
const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        contact: "Contact"
      },
      hero: {
        greeting: "Hello, I'm",
        role: "Full Stack Developer",
        description: "Building digital experiences with modern technologies. Focused on creating intuitive and performant applications.",
        cta_resume: "Download Resume",
        cta_contact: "Let's Talk"
      },
      about: {
        title: "About Me",
        subtitle: "Passionate about code and design",
        bio: "I am a dedicated developer with a passion for building scalable web applications. With expertise in React, Node.js, and modern CSS frameworks, I transform ideas into reality.",
        skills: "Technical Skills",
        experience: "Experience"
      },
      projects: {
        title: "Featured Projects",
        subtitle: "A selection of my recent work",
        view_project: "View Project"
      },
      contact: {
        title: "Get In Touch",
        subtitle: "Have a project in mind?",
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        sending: "Sending..."
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: "होम",
        about: "मेरे बारे में",
        projects: "प्रोजेक्ट्स",
        contact: "संपर्क"
      },
      hero: {
        greeting: "नमस्ते, मैं हूँ",
        role: "फुल स्टैक डेवलपर",
        description: "आधुनिक तकनीकों के साथ डिजिटल अनुभव बना रहा हूँ। सहज और प्रदर्शनकारी एप्लिकेशन बनाने पर केंद्रित।",
        cta_resume: "रिज्यूमे डाउनलोड करें",
        cta_contact: "बात करें"
      },
      about: {
        title: "मेरे बारे में",
        subtitle: "कोड और डिज़ाइन के प्रति उत्साही",
        bio: "मैं स्केलेबल वेब एप्लिकेशन बनाने के लिए एक समर्पित डेवलपर हूं। React, Node.js और आधुनिक CSS फ्रेमवर्क में विशेषज्ञता के साथ, मैं विचारों को वास्तविकता में बदलता हूं।",
        skills: "तकनीकी कौशल",
        experience: "अनुभव"
      },
      projects: {
        title: "प्रमुख प्रोजेक्ट्स",
        subtitle: "मेरे हाल के काम का एक चयन",
        view_project: "प्रोजेक्ट देखें"
      },
      contact: {
        title: "संपर्क करें",
        subtitle: "क्या आपके पास कोई प्रोजेक्ट है?",
        name: "नाम",
        email: "ईमेल",
        message: "संदेश",
        send: "संदेश भेजें",
        sending: "भेज रहा है..."
      }
    }
  },
  ur: {
    translation: {
      nav: {
        home: "ہوم",
        about: "میرے بارے میں",
        projects: "پروجیکٹس",
        contact: "رابطہ"
      },
      hero: {
        greeting: "ہیلو، میں ہوں",
        role: "فل اسٹیک ڈویلپر",
        description: "جدید ٹیکنالوجیز کے ساتھ ڈیجیٹل تجربات بنانا۔ بدیہی اور کارکردگی والی ایپلی کیشنز بنانے پر توجہ مرکوز۔",
        cta_resume: "ریزیومے ڈاؤن لوڈ کریں",
        cta_contact: "آئیے بات کرتے ہیں"
      },
      about: {
        title: "میرے بارے میں",
        subtitle: "کوڈ اور ڈیزائن کا شوقین",
        bio: "میں اسکیل ایبل ویب ایپلی کیشنز بنانے کا شوقین ڈویلپر ہوں۔ React، Node.js، اور جدید CSS فریم ورکس میں مہارت کے ساتھ، میں خیالات کو حقیقت میں بدلتا ہوں۔",
        skills: "تکنیکی مہارتیں",
        experience: "تجربہ"
      },
      projects: {
        title: "نمایاں پروجیکٹس",
        subtitle: "میرے حالیہ کام کا انتخاب",
        view_project: "پروجیکٹ دیکھیں"
      },
      contact: {
        title: "رابطہ کریں",
        subtitle: "کیا آپ کے ذہن میں کوئی پروجیکٹ ہے؟",
        name: "نام",
        email: "ای میل",
        message: "پیغام",
        send: "پیغام بھیجیں",
        sending: "بھیج رہا ہے..."
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
