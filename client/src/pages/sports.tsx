import { useEffect } from "react";
import Header from "@/components/header";
import LanguageSelector from "@/components/language-selector";
import Footer from "@/components/footer";
import SportsSection from "@/components/sports-section";
import { useHomeTranslations } from "@/hooks/use-component-translations";

const achievementKeys = ["cricket", "football", "volleyball"] as const;
const facilities = [
  {
    key: "ground",
    features: ["cricketPitch", "footballField", "athleticsTrack"],
  },
  {
    key: "indoor",
    features: ["badmintonCourt", "tableTennis", "fitnessCenter"],
  },
  {
    key: "equipment",
    features: ["cricketKits", "footballGear", "volleyballNets"],
  },
] as const;
const trainingDays = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
] as const;

export default function Sports() {
  const { t, i18n } = useHomeTranslations();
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
        <div className="slide-up delay-400">
          <SportsSection showAll localized />
        </div>

        <section className="pt-12 pb-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("sports.achievements.heading")}
              </h2>
              <p className="text-gray-600 text-lg">
                {t("sports.achievements.subtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
              {achievementKeys.map((key, index) => (
                <div
                  key={key}
                  className={`slide-up delay-${(index + 1) * 200} h-full`}
                >
                  <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-2xl transform hover:scale-105 transition-all duration-500 h-full flex flex-col justify-between border-t-4 border-blue-500">
                    <div>
                      <div className="inline-block mb-4">
                        <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
                          {t(`sports.achievements.items.${key}.sport`)}
                        </div>
                      </div>
                      <h4 className="text-2xl font-semibold text-gray-800 mb-4">
                        {t(`sports.achievements.items.${key}.title`)}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {t(`sports.achievements.items.${key}.description`)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-indigo-50 via-blue-50 to-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("sports.facilities.heading")}
              </h2>
              <p className="text-gray-600 text-lg">
                {t("sports.facilities.subtitle")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
              {facilities.map((facility, index) => (
                <div
                  key={facility.key}
                  className={`slide-up delay-${(index + 1) * 200} h-full`}
                >
                  <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-8 h-full flex flex-col justify-between hover:shadow-2xl transform hover:scale-105 transition-all duration-500">
                    <div>
                      <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4">
                        {t(`sports.facilities.items.${facility.key}.name`)}
                      </h3>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {t(`sports.facilities.items.${facility.key}.description`)}
                      </p>
                    </div>
                    <div className="space-y-3 mt-auto">
                      {facility.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center space-x-3 rtl:space-x-reverse group"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                          <span className="text-gray-700 font-medium">
                            {t(
                              `sports.facilities.items.${facility.key}.features.${feature}`,
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 slide-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("sports.schedule.heading")}
              </h2>
              <p className="text-gray-600 text-lg">
                {t("sports.schedule.subtitle")}
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden slide-up delay-400">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className="px-6 py-4 text-start font-semibold">
                          {t("sports.schedule.columns.day")}
                        </th>
                        <th className="px-6 py-4 text-start font-semibold">
                          {t("sports.schedule.columns.time")}
                        </th>
                        <th className="px-6 py-4 text-start font-semibold">
                          {t("sports.schedule.columns.sport")}
                        </th>
                        <th className="px-6 py-4 text-start font-semibold">
                          {t("sports.schedule.columns.venue")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {trainingDays.map((day) => (
                        <tr
                          key={day}
                          className="hover:bg-blue-50 transition-colors duration-300"
                        >
                          <td className="px-6 py-4 text-gray-800 font-semibold">
                            {t(`sports.schedule.sessions.${day}.day`)}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {t("sports.schedule.practiceTime")}
                          </td>
                          <td className="px-6 py-4 text-gray-600 font-medium">
                            {t(`sports.schedule.sessions.${day}.sport`)}
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {t(`sports.schedule.sessions.${day}.venue`)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer localized direction={direction} />
    </div>
  );
}
