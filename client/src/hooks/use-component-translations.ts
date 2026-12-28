import { useTranslation } from "react-i18next";
import pageI18n from "@/lib/page-i18n";

type TranslationNamespace =
  | "about"
  | "header"
  | "footer"
  | "home"
  | "faculty"
  | "programs"
  | "gallery"
  | "contact";

function useComponentTranslations(namespace: TranslationNamespace) {
  return useTranslation(namespace, {
    i18n: pageI18n,
    useSuspense: false,
  });
}

export function useAboutTranslations() {
  return useComponentTranslations("about");
}

export function useHeaderTranslations() {
  return useComponentTranslations("header");
}

export function useFooterTranslations() {
  return useComponentTranslations("footer");
}

export function useHomeTranslations() {
  return useComponentTranslations("home");
}

export function useFacultyTranslations() {
  return useComponentTranslations("faculty");
}

export function useProgramsTranslations() {
  return useComponentTranslations("programs");
}

export function useGalleryTranslations() {
  return useComponentTranslations("gallery");
}

export function useContactTranslations() {
  return useComponentTranslations("contact");
}
