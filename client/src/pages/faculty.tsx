import React, { useEffect } from "react";
import { Trans } from "react-i18next";
import { Link } from "wouter";
import Header from "@/components/header";
import LanguageSelector from "@/components/language-selector";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { facultyMembers } from "@/lib/faculty-data";
import { useFacultyTranslations } from "@/hooks/use-component-translations";

const departments = [
  {
    key: "commerce",
    icon: "fas fa-chart-line",
    color: "bg-primary "
  },
  {
    key: "computerSciences",
    icon: "fas fa-users-cog",
    color: "bg-primary "
  },
  {
    key: "english",
    icon: "fas fa-book-open",
    color: "bg-primary "
  }
];

export default function Faculty() {
  const { t, i18n } = useFacultyTranslations();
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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 text-black py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 slide-up bg-gradient-to-r from-white to-blue-100 bg-clip-text text-black">
              {t("pageTitle")}
            </h1>
            <p className="text-lg  md:text-xl opacity-90 slide-up delay-200 leading-relaxed max-w-2xl mx-auto">
              {t("pageSubtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* All Faculty Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {facultyMembers.map((member) => (
              <Card
                key={member.id}
                className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden h-full flex flex-col 
                     transition-all duration-300 group hover:shadow-xl hover:-translate-y-1"
                data-testid={`card-faculty-${member.id}`}
              >

                {/* Image Section */}
                <div className="relative overflow-hidden flex-shrink-0">
                  <img
                    src={member.image}
                    alt={t(`members.${member.slug}.name`)}
                    className="w-full h-80 object-cover object-top 
                         transition-transform duration-500 group-hover:scale-110"
                    data-testid={`img-faculty-${member.id}`}
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent 
                            opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white 
                            text-xs font-bold px-3 py-2 rounded-full shadow-lg backdrop-blur-sm border border-white/20
                            transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
                    {t(`members.${member.slug}.experience`)}
                  </div>
                </div>

                {/* Content Section */}
                <CardContent className="p-5 flex flex-col flex-grow bg-gradient-to-b from-white to-gray-50/50">
                  <div className="mb-4 flex-grow text-center">

                    <h3
                      className="text-xl font-bold text-gray-900 mb-3 leading-tight h-12 flex items-center justify-center
                           transition-colors duration-300 group-hover:text-blue-600"
                      data-testid={`text-faculty-name-${member.id}`}
                    >
                      {t(`members.${member.slug}.name`)}
                    </h3>

                    <p
                      className="text-blue-600 font-semibold text-base mb-2 h-6"
                      data-testid={`text-faculty-position-${member.id}`}
                    >
                      {t(`members.${member.slug}.position`)}
                    </p>

                    <p
                      className="text-gray-500 text-sm font-medium mb-2 h-5 mt-[30px]"
                      data-testid={`text-faculty-department-${member.id}`}
                    >
                      {member.department
                        ? t(`members.${member.slug}.department`)
                        : ""}
                    </p>

                    <p
                      className="text-gray-600 text-sm mb-3 h-5"
                      data-testid={`text-faculty-qualification-${member.id}`}
                    >
                      {t(`members.${member.slug}.qualification`)}
                    </p>
                  </div>

                  {/* Button */}
                  <div className="mt-auto">
                    <Link href={`/faculty/${member.slug}`} data-testid={`link-faculty-profile-${member.id}`}>
                      <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm py-3 rounded-lg
                                   transition-all duration-300 font-semibold shadow-lg border border-blue-500/20
                                   hover:shadow-xl hover:-translate-y-1 hover:from-blue-700 hover:to-blue-800">
                        <span className={isUrdu ? "ml-2" : "mr-2"}>
                          {t("viewProfile")}
                        </span>
                        <i
                          className={`fas ${
                            isUrdu ? "fa-arrow-left" : "fa-arrow-right"
                          } text-xs transition-transform duration-300 ${
                            isUrdu
                              ? "group-hover:-translate-x-1"
                              : "group-hover:translate-x-1"
                          }`}
                        ></i>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </section>




      {/* Simplified Departments Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-100 rounded-full -translate-x-16 -translate-y-16 opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-100 rounded-full translate-x-16 translate-y-16 opacity-50"></div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12 slide-up">
            <div className="inline-block">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("departments.heading")}
              </h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              {t("departments.subtitle")}
            </p>
          </div>

          {/* Updated grid with equal-height cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
            {departments.map((dept, index) => (
              <div key={index} className={`slide-up delay-${(index + 1) * 200} h-full`}>
                <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group h-full flex flex-col justify-between">

                  {/* Top content */}
                  <div>
                    <div
                      className={`w-16 h-16 ${dept.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                    >
                      <i className={`${dept.icon} text-white text-2xl`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {t(`departments.items.${dept.key}.name`)}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                      {t(`departments.items.${dept.key}.description`)}
                    </p>
                  </div>

                  {/* Bottom content */}
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-500 mb-1">
                      {t("departments.headLabel")}
                    </p>
                    <p className="font-bold text-blue-600">
                      {t(`departments.items.${dept.key}.head`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simplified Faculty Achievements */}
      <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 slide-up">
            <div className="inline-block">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t("achievements.heading")}
              </h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
            </div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              {t("achievements.subtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="slide-up delay-200">
              <div className="bg-[var(--primary)] text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full min-h-[250px]">
                <div className="flex items-center mb-4">
                  <div className={`bg-white/20 p-3 rounded-xl ${isUrdu ? "ml-3" : "mr-3"} group-hover:scale-110 transition-transform duration-300`}>
                    <i className="fas fa-award text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      {t("achievements.publicationsHeading")}
                    </h3>
                    <div className="w-12 h-0.5 bg-white/40"></div>
                  </div>
                </div>
                <p className="text-white leading-relaxed">
                  <Trans
                    i18n={i18n}
                    ns="faculty"
                    i18nKey="achievements.publications"
                    components={{ strong: <span className="font-bold" /> }}
                  />
                </p>
              </div>
            </div>

            <div className="slide-up delay-400">
              <div className="bg-[var(--primary)] text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group flex flex-col h-full min-h-[250px]">
                <div className="flex items-center mb-4">
                  <div className={`bg-white/20 p-3 rounded-xl ${isUrdu ? "ml-3" : "mr-3"} group-hover:scale-110 transition-transform duration-300`}>
                    <i className="fas fa-trophy text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      {t("achievements.awardsHeading")}
                    </h3>
                    <div className="w-12 h-0.5 bg-white/40"></div>
                  </div>
                </div>
                <p className="text-white leading-relaxed">
                  <Trans
                    i18n={i18n}
                    ns="faculty"
                    i18nKey="achievements.awards"
                    components={{ strong: <span className="font-bold" /> }}
                  />
                </p>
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
