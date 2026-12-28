import { useEffect } from "react";
import { Trans } from "react-i18next";
import Header from "@/components/header";
import LanguageSelector from "@/components/language-selector";
import Footer from "@/components/footer";
import { useAboutTranslations } from "@/hooks/use-component-translations";
import collegeImage from "@/assets/hero1.jpg";

export default function About() {
  const { t, i18n } = useAboutTranslations();
  const isUrdu = i18n.resolvedLanguage === "ur";
  const language = isUrdu ? "ur" : "en";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen page-fade-in">
      <Header
        localized
        direction={isUrdu ? "rtl" : "ltr"}
        languageSwitcher={<LanguageSelector />}
      />

      <main
        className={isUrdu ? "urdu-content" : undefined}
        dir={language === "ur" ? "rtl" : "ltr"}
        lang={language}
      >
        {/* Page Header */}
        <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-black py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 slide-up">
              {t("pageTitle")}
            </h1>
            <p className="text-xl opacity-90 slide-up delay-200">
              {t("pageSubtitle")}
            </p>
          </div>
        </section>

        {/* About Description Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* College Image - Left Side */}
                <div className="slide-up delay-600 overflow-hidden rounded-lg shadow-xl sticky top-8">
                  <img
                    src={collegeImage}
                    alt={t("campusImageAlt")}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Text Content - Right Side */}
                <div className="space-y-6 text-black leading-relaxed">
                  <p className="slide-up delay-800 text-lg">
                    <Trans
                      i18n={i18n}
                      i18nKey="description.established"
                      components={{ strong: <span className="font-bold" /> }}
                    />
                  </p>
                  <p className="slide-up delay-1000 text-lg">
                    <Trans
                      i18n={i18n}
                      i18nKey="description.improvements"
                      components={{ strong: <span className="font-bold" /> }}
                    />
                  </p>
                  <p className="slide-up delay-1200 text-lg">
                    <Trans
                      i18n={i18n}
                      i18nKey="description.facilities"
                      components={{ strong: <span className="font-bold" /> }}
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="slide-up delay-600 transform hover:scale-105 transition-transform duration-500">
                  <div className="h-full p-8 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg hover:shadow-2xl transition-shadow duration-500">
                    <h2 className="text-3xl font-bold text-black mb-6">
                      {t("mission.title")}
                    </h2>
                    <p className="text-black leading-relaxed text-lg">
                      {t("mission.description")}
                    </p>
                  </div>
                </div>
                <div className="slide-up delay-800 transform hover:scale-105 transition-transform duration-500">
                  <div className="h-full p-8 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg hover:shadow-2xl transition-shadow duration-500">
                    <h2 className="text-3xl font-bold text-black mb-6">
                      {t("vision.title")}
                    </h2>
                    <p className="text-black leading-relaxed text-lg">
                      {t("vision.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                {t("values.title")}
              </h2>
              <p className="text-black text-lg">{t("values.subtitle")}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center p-6 rounded-lg shadow-lg bg-[#89c5fd] slide-up delay-200 transform hover:scale-110 hover:shadow-2xl transition-all duration-500">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {t("values.excellence.title")}
                </h3>
                <p className="text-gray-600">
                  {t("values.excellence.description")}
                </p>
              </div>
              <div className="text-center p-6 rounded-lg shadow-lg bg-[#89c5fd] slide-up delay-400 transform hover:scale-110 hover:shadow-2xl transition-all duration-500">
                <h3 className="text-xl font-semibold text-black mb-3">
                  {t("values.integrity.title")}
                </h3>
                <p className="text-black">
                  {t("values.integrity.description")}
                </p>
              </div>
              <div className="text-center p-6 rounded-lg shadow-lg bg-[#89c5fd] slide-up delay-600 transform hover:scale-110 hover:shadow-2xl transition-all duration-500">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {t("values.innovation.title")}
                </h3>
                <p className="text-black">
                  {t("values.innovation.description")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        localized
        direction={isUrdu ? "rtl" : "ltr"}
      />
    </div>
  );
}
