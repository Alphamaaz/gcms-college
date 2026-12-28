import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useHomeTranslations } from "@/hooks/use-component-translations";
import hero1 from "@/assets/hero1.jpg";
import hero2 from "@/assets/hero2.jpg";
import hero3 from "@/assets/hero3.jpg";

interface Slide {
  id: number;
  title: string;
  description: string;
  image: string;
  buttonText: string;
  modalTitle: string;
  modalDescription?: string;
  modalAchievements?: string[];
}

export default function HeroCarousel() {
  const { t, i18n } = useHomeTranslations();
  const isUrdu = i18n.resolvedLanguage === "ur";
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalSlideId, setModalSlideId] = useState<number | null>(null);

  const slides: Slide[] = [
    {
      id: 0,
      title: t("heroCarousel.slides.admissions.title"),
      description: t("heroCarousel.slides.admissions.description"),
      image: hero1,
      buttonText: t("heroCarousel.slides.admissions.button"),
      modalTitle: t("heroCarousel.slides.admissions.modalTitle"),
      modalDescription: t("heroCarousel.slides.admissions.modalDescription"),
    },
    {
      id: 1,
      title: t("heroCarousel.slides.about.title"),
      description: t("heroCarousel.slides.about.description"),
      image: hero2,
      buttonText: t("heroCarousel.slides.about.button"),
      modalTitle: t("heroCarousel.slides.about.modalTitle"),
      modalDescription: t("heroCarousel.slides.about.modalDescription"),
    },
    {
      id: 2,
      title: t("heroCarousel.slides.achievements.title"),
      description: t("heroCarousel.slides.achievements.description"),
      image: hero3,
      buttonText: t("heroCarousel.slides.achievements.button"),
      modalTitle: t("heroCarousel.slides.achievements.modalTitle"),
      modalAchievements: [
        t("heroCarousel.slides.achievements.achievement1"),
        t("heroCarousel.slides.achievements.achievement2"),
        t("heroCarousel.slides.achievements.achievement3"),
      ],
    },
  ];
  const modalSlide = slides.find((slide) => slide.id === modalSlideId);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const openModal = (slideId: number) => {
    setModalSlideId(slideId);
    setIsModalOpen(true);
  };

  return (
    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] xl:h-[550px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-8 gap-4">
            <div className="text-white max-w-2xl">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-3 drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-sm sm:text-base lg:text-lg mb-4 drop-shadow-md">
                {slide.description}
              </p>
              <Button
                className="bg-white text-green-700 hover:bg-green-100 px-6 py-2 rounded shadow-md transition-all duration-200"
                onClick={() => openModal(slide.id)}
              >
                {slide.buttonText}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 w-full flex justify-center gap-2 sm:gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={t("heroCarousel.goToSlide", { number: index + 1 })}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-opacity ${
              index === currentSlide ? "bg-white opacity-100" : "bg-white opacity-50"
            } hover:opacity-100`}
          />
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4 transition-opacity duration-300">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative transform scale-95 animate-in fade-in-zoom">
            <button
              className={`absolute top-3 ${
                isUrdu ? "left-3 right-auto" : "right-3"
              } text-gray-600 hover:text-gray-900 font-bold text-2xl`}
              onClick={() => setIsModalOpen(false)}
              aria-label={t("heroCarousel.close")}
            >
              ×
            </button>
            {modalSlide && (
              <div>
                <h3 className="text-xl font-bold mb-2">{modalSlide.modalTitle}</h3>
                {modalSlide.modalDescription && <p>{modalSlide.modalDescription}</p>}
                {modalSlide.modalAchievements && (
                  <ul className={`list-disc ${isUrdu ? "mr-5" : "ml-5"}`}>
                    {modalSlide.modalAchievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

