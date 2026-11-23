import type { SupportedLang } from "./../runtime/i18n/lang";

export type Lang = SupportedLang;

export const LANGUAGES: { code: Lang; flag: string; label: string }[] = [
  { code: "cs", flag: "CZ", label: "Čeština" },
  { code: "en", flag: "GB", label: "English" },
];
