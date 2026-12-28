import { useEffect } from "react";
import Header from "@/components/header";
import LanguageSelector from "@/components/language-selector";
import Footer from "@/components/footer";
import { useGalleryTranslations } from "@/hooks/use-component-translations";

// Import your local images
import sportsImage from "@/assets/team1 (1).jpg";
import teamImage from "@/assets/team1 (2).jpg";
import sportImage from "@/assets/team1 (3).jpg";
import LabImage from "@/assets/Lab.jpg";
import campusImage from "@/assets/hero1.jpg";
import classImage from "@/assets/classroom.jpg";
import event1Image from "@/assets/event1 (1).jpg";
import event2Image from "@/assets/event1 (2).jpg";
import event3Image from "@/assets/event1 (3).jpg";
// import footballImage from "@/assets/football-team.jpg";
import annualFunctionVideo from "@/assets/annual-function.mp4";
import cricket from "@/assets/GCMScricket.jpeg"
import Vollyball from "@/assets/Footbal.jpeg"
import Event1 from "@/assets/Event1.jpeg";
import Event3 from "@/assets/event3.jpeg";
import Event4 from "@/assets/event4.jpeg";

import tour1 from "@/assets/Tour1.jpeg";
import tour2 from "@/assets/Tour2.jpeg";
import tour3 from "@/assets/Tour3.jpeg";


const galleryCategories = [
  {
    key: "academicEvents",
    images: [
      {
        key: "prizeDistribution",
        src: event1Image,
      },
      {
        key: "graduation",
        src: event2Image,
      },
      {
        key: "conference",
        src: event3Image,
      },
      {
        key: "conferenceEvent",
        src: Event1,
      },
      {
        key: "graduationEventOne",
        src: Event3,
      },
      {
        key: "graduationEventTwo",
        src: Event4,
      },
    ],
  },
  {
    key: "sportsActivities",
    images: [
      // {
      //   src: "",
      //   alt: "Hockey Team",
      //   description: "Hockey team in action during championship",
      // },
      {
        key: "cricketMatch",
        src: cricket,
      },
      // {
      //   src: "",
      //   alt: "Inter-college Sports",
      //   description: "Energetic moments from inter-college sports competition",
      // },
    ],
  },
  {
    key: "campusLife",
    images: [
      {
        key: "campusView",
        src: campusImage,
      },
      {
        key: "library",
        src: LabImage,
      },
      {
        key: "classroom",
        src: classImage,
      },
      {
        key: "campusTourOne",
        src: tour1,
      },
      {
        key: "campusTourTwo",
        src: tour2,
      },
    ],
  },
];

export default function Gallery() {
  const { t, i18n } = useGalleryTranslations();
  const isUrdu = i18n.resolvedLanguage === "ur";
  const direction = isUrdu ? "rtl" : "ltr";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen page-fade-in bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header
        localized
        direction={direction}
        languageSwitcher={<LanguageSelector />}
      />

      <main
        className={isUrdu ? "urdu-content" : undefined}
        dir={direction}
        lang={isUrdu ? "ur" : "en"}
      >
        <section className="text-white pt-12 pb-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4 text-center text-black">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 slide-up">
              {t("page.title")}
            </h1>
            <p className="text-xl opacity-90 slide-up delay-200">
              {t("page.subtitle")}
            </p>
          </div>
        </section>

      <div className="container mx-auto px-4 py-12">
        {galleryCategories.map((category, categoryIndex) => (
          <div key={category.key} className="mb-16">
            <div
              className={`text-center mb-8 slide-up delay-${categoryIndex * 200}`}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t(`page.categories.${category.key}.title`)}
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>

            {/* Image Grid */}
            <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
              {category.images.map((image, imageIndex) => (
                <div
                  key={image.key}
                  className={`w-full md:w-[calc(33.333%-1rem)] group cursor-pointer slide-up delay-${(imageIndex + 1) * 100}`}
                  onClick={() => (window.location.href = image.src)}
                >
                  <div className="relative overflow-hidden rounded-xl shadow-lg">
                    <img
                      src={image.src}
                      alt={t(
                        `page.categories.${category.key}.images.${image.key}.alt`,
                      )}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                        <i className="fas fa-search-plus text-2xl mb-2"></i>
                        <p className="text-sm">
                          {t(
                            `page.categories.${category.key}.images.${image.key}.description`,
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                  <h4 className="mt-4 text-center font-semibold text-gray-800">
                    {t(
                      `page.categories.${category.key}.images.${image.key}.alt`,
                    )}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Video Gallery */}
        <div className="mb-16">
          <div className="text-center mb-12 slide-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("video.heading")}
            </h2>
            <p className="text-gray-600 text-lg">
              {t("video.subtitle")}
            </p>
          </div>
          <div className="max-w-3xl mx-auto slide-up delay-200">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <video
                src={annualFunctionVideo}
                controls
                className="w-full h-auto"
                aria-label={t("video.annualFunction.title")}
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">
                  {t("video.annualFunction.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("video.annualFunction.description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>

      <Footer localized direction={direction} />
    </div>
  );
}



