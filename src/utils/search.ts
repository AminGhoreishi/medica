export const escapeRegex = (str: string): string => {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const normalizePersian = (text: string): string => {
  return text
    .replace(/\u064A/g, "ی")
    .replace(/\u0649/g, "ی")
    .replace(/\u0643/g, "ک")
    .replace(/\u0629/g, "ه")
    .replace(/[\u200B-\u200D\uFEFF]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export const buildPersianRegexPattern = (term: string): string => {
  const escaped = escapeRegex(term.trim());
  return escaped
    .replace(/[یيى]/g, "[یيى]")
    .replace(/[کك]/g, "[کك]")
    .replace(/[هة]/g, "[هة]")
    .replace(/[اآأإ]/g, "[اآأإ]")
    .replace(/[\s\u200c]+/g, "[\\s\\u200c]+");
};

export const CITY_SLUG_MAP: Readonly<Record<string, string>> = {
  tehran: "تهران",
  mashhad: "مشهد",
  isfahan: "اصفهان",
  shiraz: "شیراز",
  tabriz: "تبریز",
  karaj: "کرج",
  qom: "قم",
  ahvaz: "اهواز",
  rasht: "رشت",
  kermanshah: "کرمانشاه",
  urmia: "ارومیه",
  yazd: "یزد",
};
