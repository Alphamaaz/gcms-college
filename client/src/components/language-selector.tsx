import pageI18n from "@/lib/page-i18n";
import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n } = useTranslation("header", {
    i18n: pageI18n,
    useSuspense: false,
  });
  const language = i18n.resolvedLanguage === "ur" ? "ur" : "en";

  return (
    <label htmlFor="site-language">
      <span className="sr-only">Select language</span>
      <select
        id="site-language"
        value={language}
        onChange={(event) => void i18n.changeLanguage(event.target.value)}
        className="ml-2 rounded-md border border-blue-700 bg-white px-2 py-2 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="ur">Urdu</option>
      </select>
    </label>
  );
}
