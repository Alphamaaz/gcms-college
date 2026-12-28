import { useEffect } from "react";
import Header from "@/components/header";
import LanguageSelector from "@/components/language-selector";
import Footer from "@/components/footer";
import AcademicPrograms from "@/components/academic-programs";
import { useProgramsTranslations } from "@/hooks/use-component-translations";

export default function Programs() {
  const { t, i18n } = useProgramsTranslations();
  const isUrdu = i18n.resolvedLanguage === "ur";
  const direction = isUrdu ? "rtl" : "ltr";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen page-fade-in">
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
        <div className="slide-up delay-400 py-16">
          <AcademicPrograms localized />
        </div>

        <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("admissionRequirements.heading")}
              </h2>
              <p className="text-gray-600 text-lg">
                {t("admissionRequirements.subtitle")}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center slide-up delay-200">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user-graduate text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {t("admissionRequirements.qualification.title")}
                </h3>
                <p className="text-gray-600">
                  {t("admissionRequirements.qualification.description")}
                </p>
              </div>
              <div className="text-center slide-up delay-400">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-file-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {t("admissionRequirements.documentation.title")}
                </h3>
                <p className="text-gray-600">
                  {t("admissionRequirements.documentation.description")}
                </p>
              </div>
              <div className="text-center slide-up delay-600">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-calendar-alt text-white text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {t("admissionRequirements.deadline.title")}
                </h3>
                <p className="text-gray-600">
                  {t("admissionRequirements.deadline.description")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer localized direction={direction} />
    </div>
  );
}
