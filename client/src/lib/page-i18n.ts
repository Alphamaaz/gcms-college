import { createInstance } from "i18next";
import englishAbout from "@/locales/en/about.json";
import englishFooter from "@/locales/en/footer.json";
import englishFaculty from "@/locales/en/faculty.json";
import englishHeader from "@/locales/en/header.json";
import englishHome from "@/locales/en/home.json";
import englishPrograms from "@/locales/en/programs.json";
import englishGallery from "@/locales/en/gallery.json";
import englishContact from "@/locales/en/contact.json";
import urduFooter from "@/locales/ur/footer.json";
import urduFaculty from "@/locales/ur/faculty.json";
import urduAbout from "@/locales/ur/about.json";
import urduHeader from "@/locales/ur/header.json";
import urduHome from "@/locales/ur/home.json";
import urduPrograms from "@/locales/ur/programs.json";
import urduGallery from "@/locales/ur/gallery.json";
import urduContact from "@/locales/ur/contact.json";

const pageI18n = createInstance();

void pageI18n.init({
  resources: {
    en: {
      about: englishAbout,
      header: englishHeader,
      footer: englishFooter,
      home: englishHome,
      faculty: englishFaculty,
      programs: englishPrograms,
      gallery: englishGallery,
      contact: englishContact,
    },
    ur: {
      about: urduAbout,
      header: urduHeader,
      footer: urduFooter,
      home: urduHome,
      faculty: urduFaculty,
      programs: urduPrograms,
      gallery: urduGallery,
      contact: urduContact,
    },
  },
  lng: "en",
  fallbackLng: "en",
  supportedLngs: ["en", "ur"],
  ns: [
    "about",
    "header",
    "footer",
    "home",
    "faculty",
    "programs",
    "gallery",
    "contact",
  ],
  defaultNS: "about",
  interpolation: { escapeValue: false },
  initAsync: false,
});

export default pageI18n;
