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
        role: "Researcher & project Originator - Aquarenew Dynamics project - Innovator of FEPR Systems",
        description: "Turning sewage wastewater into clean electricity—driving sustainable growth through smart reuse and circular innovation",
        cta_contact: "Let's Talk",
        cta_resume: "Download Resume",
      },
      about: {
        title: "About Aquarenew Dynamics",
        bio: "In India, millions of liters of untreated waste sewage water are discharged into rivers every day, severely degrading water quality and aquatic life. Major rivers such as the Ganga, Yamuna, and Godavari are increasingly burdened by domestic and industrial effluents. This uncontrolled discharge threatens public health, agriculture, and biodiversity while wasting a potential resource.Coal and nuclear power cause serious environmental and social harm—coal releases greenhouse gases and toxic pollutants that damage air, water, land, and human health, while nuclear power creates long-lasting radioactive waste, carries accident and security risks, and is extremely costly to build and maintain. Both rely on heavy water use, harm ecosystems, and leave behind dangerous residues. The Aquarenew Dynamics Project transforms this sewage flow into opportunity through a four-stage system of filtration, energy generation, purification, and reuse (FEPR). The project aims to protect rivers, generate clean energy, and supply reusable water for daily and industrial needs turning pollution into sustainable progress.",
      },
      contact: {
        title: "Get In Touch",
        subtitle: "Have a something in mind?",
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
