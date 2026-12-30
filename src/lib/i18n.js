import es from "../locales/es.json";
import en from "../locales/en.json";

const locales = { es, en };

export function getTranslations(locale) {
    return locales[locale] || locales["es"];
}
