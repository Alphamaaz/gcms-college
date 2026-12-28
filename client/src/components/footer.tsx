import { Link } from "wouter";
import AptechmediaLogo from "@/assets/logos/apptechmedia.png";
import englishFooter from "@/locales/en/footer.json";
import { useFooterTranslations } from "@/hooks/use-component-translations";

type FooterProps = {
  direction?: "ltr" | "rtl";
  localized?: boolean;
};

export default function Footer({
  direction = "ltr",
  localized = false,
}: FooterProps) {
  const { t } = useFooterTranslations();
  const content = localized
    ? {
        institutionName: t("institutionName"),
        institutionSubtitle: t("institutionSubtitle"),
        institutionDescription: t("institutionDescription"),
        facebookLabel: t("facebookLabel"),
        quickLinksTitle: t("quickLinksTitle"),
        quickLinks: {
          about: t("quickLinks.about"),
          faculty: t("quickLinks.faculty"),
          programs: t("quickLinks.programs"),
          sports: t("quickLinks.sports"),
          gallery: t("quickLinks.gallery"),
          contact: t("quickLinks.contact"),
        },
        contactInfoTitle: t("contactInfoTitle"),
        address: t("address"),
        country: t("country"),
        phone: t("phone"),
        email: t("email"),
        copyright: t("copyright"),
        poweredBy: t("poweredBy"),
        aptechmedia: t("aptechmedia"),
        aptechmediaLogoAlt: t("aptechmediaLogoAlt"),
        linkArrow: t("linkArrow"),
      }
    : englishFooter;
  const quickLinks = [
    { href: "/about", label: content.quickLinks.about, testId: "link-footer-about" },
    { href: "/faculty", label: content.quickLinks.faculty, testId: "link-footer-faculty" },
    { href: "/programs", label: content.quickLinks.programs, testId: "link-footer-programs" },
    { href: "/sports", label: content.quickLinks.sports, testId: "link-footer-sports" },
    { href: "/gallery", label: content.quickLinks.gallery, testId: "link-footer-gallery" },
    { href: "/contact", label: content.quickLinks.contact, testId: "link-footer-contact" },
  ];

  return (
    <footer
      id="contact"
      dir={direction}
      lang={direction === "rtl" ? "ur" : "en"}
      className={`bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-20 pb-6 ${
        direction === "rtl" ? "urdu-content" : ""
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Institution Info */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="flex items-center space-x-4 rtl:space-x-reverse mb-6 group"
            >
              <div className="transform group-hover:scale-105 transition-transform duration-300">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent" data-testid="text-footer-title">
                  {content.institutionName}
                </h3>
                <p className="text-gray-400 text-sm mt-1" data-testid="text-footer-subtitle">
                  {content.institutionSubtitle}
                </p>
              </div>
            </Link>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed" data-testid="text-footer-description">
              {content.institutionDescription}
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/gcmsghallanai/" 
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:from-blue-600 hover:to-blue-700 transform hover:scale-110 hover:shadow-lg transition-all duration-300"
                data-testid="link-social-facebook"
                aria-label={content.facebookLabel}
              >
                <i className="fab fa-facebook-f text-lg"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 pb-6 relative inline-block" data-testid="text-quick-links-title">
              {content.quickLinksTitle}
              <span className="absolute bottom-0 left-0 rtl:left-auto rtl:right-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors flex items-center group"
                    data-testid={item.testId}
                  >
                    <span
                      aria-hidden="true"
                      className={`${
                        direction === "rtl" ? "ml-2" : "mr-2"
                      } opacity-0 group-hover:opacity-100 transition-opacity`}
                    >
                      {content.linkArrow}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 pb-6 relative inline-block" data-testid="text-contact-info-title">
              {content.contactInfoTitle}
              <span className="absolute bottom-0 left-0 rtl:left-auto rtl:right-0 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
            </h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 rtl:space-x-reverse group">
                <i className="fas fa-map-marker-alt text-blue-400 mt-1 group-hover:scale-110 transition-transform"></i>
                <div data-testid="text-contact-address">
                  <p className="text-gray-300">{content.address}</p>
                  <p className="text-gray-300">{content.country}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 rtl:space-x-reverse group">
                  <i className="fas fa-phone text-blue-400 group-hover:scale-110 transition-transform"></i>
                  <p className="text-gray-300" dir="ltr" data-testid="text-contact-phone">
                    {content.phone}
                  </p>
                </div>
                {/* <div className="flex items-center space-x-3 group ml-8">
                  <p className="text-gray-300" data-testid="text-contact-phone-2">0305-9280626</p>
                </div> */}
              </div>
              <div className="flex items-start space-x-3 rtl:space-x-reverse group">
                <i className="fas fa-envelope text-blue-400 mt-1 shrink-0 group-hover:scale-110 transition-transform"></i>
                <p
                  className="text-gray-300 break-all text-sm"
                  dir="ltr"
                  data-testid="text-contact-email"
                >
                  {content.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Left Side */}
          <p className="text-gray-400 text-sm" data-testid="text-footer-copyright">
            {content.copyright}
          </p>

          {/* Right Side */}
          <div className="flex items-center space-x-3 rtl:space-x-reverse group">
            <span className="text-gray-400 text-sm">
              {content.poweredBy}{" "}
              <strong className="text-blue-400 group-hover:text-blue-300 transition-colors">
                {content.aptechmedia}
              </strong>
            </span>
            <img 
              src={AptechmediaLogo} 
              alt={content.aptechmediaLogoAlt}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-blue-400 ring-offset-2 ring-offset-gray-900 transform group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}