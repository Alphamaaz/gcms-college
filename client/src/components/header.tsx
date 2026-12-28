import { useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import GcmsLogo from "@/assets/logos/gcms-logo.png";
import englishHeader from "@/locales/en/header.json";
import { useHeaderTranslations } from "@/hooks/use-component-translations";

type HeaderProps = {
  languageSwitcher?: ReactNode;
  direction?: "ltr" | "rtl";
  localized?: boolean;
};

export default function Header({
  languageSwitcher,
  direction = "ltr",
  localized = false,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [paused, setPaused] = useState(false);
  const { t } = useHeaderTranslations();
  const ticker = localized
    ? {
        admissions: t("announcementBar.admissions"),
        examination: t("announcementBar.examination"),
        contact: t("announcementBar.contact"),
      }
    : englishHeader.announcementBar;
  const navigation = localized
    ? {
        siteName: t("navbar.siteName"),
        logoAlt: t("navbar.logoAlt"),
        links: {
          home: t("navbar.links.home"),
          about: t("navbar.links.about"),
          faculty: t("navbar.links.faculty"),
          programs: t("navbar.links.programs"),
          sports: t("navbar.links.sports"),
          gallery: t("navbar.links.gallery"),
          contact: t("navbar.links.contact"),
        },
      }
    : englishHeader.navbar;
  const isActive = (path: string) => location === path;

  const navItems = [
    { label: navigation.links.home, path: "/" },
    { label: navigation.links.about, path: "/about" },
    { label: navigation.links.faculty, path: "/faculty" },
    { label: navigation.links.programs, path: "/programs" },
    { label: navigation.links.sports, path: "/sports" },
    { label: navigation.links.gallery, path: "/gallery" },
    { label: navigation.links.contact, path: "/contact" },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Flash Bar */}
      <div
        className="bg-primary text-white py-2 overflow-hidden text-sm cursor-pointer"
        onClick={() => setPaused(!paused)}
      >
        <div
          className="container mx-auto px-4"
          dir={direction}
          lang={direction === "rtl" ? "ur" : "en"}
        >
          <div
            className="flex items-center space-x-10 rtl:space-x-reverse animate-marquee whitespace-nowrap"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            <span className="flex items-center">
              <i
                className={`fas fa-bullhorn ${
                  direction === "rtl" ? "ml-2" : "mr-2"
                }`}
              ></i>
              {ticker.admissions}
            </span>
            <span className="flex items-center">
              <i
                className={`fas fa-laptop ${
                  direction === "rtl" ? "ml-2" : "mr-2"
                }`}
              ></i>
              {ticker.examination}
            </span>
            <span className="flex items-center">
              <i
                className={`fas fa-phone ${
                  direction === "rtl" ? "ml-2" : "mr-2"
                }`}
              ></i>
              {ticker.contact}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className="border-b border-gray-200"
        dir={direction}
        lang={direction === "rtl" ? "ur" : "en"}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo + Title */}
          <Link
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img src={GcmsLogo} alt={navigation.logoAlt} className="h-12 w-auto" />
            <span className="text-lg font-bold text-gray-800">
              {navigation.siteName}
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className={`relative font-medium transition-colors duration-300 ${
                  isActive(item.path)
                    ? "text-primary after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-primary"
                    : "text-gray-700 hover:text-primary after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {languageSwitcher && (
            <div className="shrink-0">{languageSwitcher}</div>
          )}

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <i className="fas fa-bars text-xl"></i>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px]"
              dir={direction}
              lang={direction === "rtl" ? "ur" : "en"}
            >
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2 font-medium transition-colors duration-300 ${
                      isActive(item.path)
                        ? "text-primary bg-blue-50 rounded-md"
                        : "text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

