// constants/i18n.js
// Soporte para 4 idiomas: Español (default), Inglés, Francés, Alemán

import { I18n } from "i18n-js";
import * as Localization from "expo-localization";

const translations = {
  // Español - DEFAULT
  es: {
    welcome: "Bienvenido",
    enter: "Entrar",
    language: "Idioma",
    selectLanguage: "Seleccionar idioma",
    spanish: "Español",
    english: "Inglés",
    french: "Francés",
    german: "Alemán",
    appName: "Mi primer proyecto Android",
  },
  // Inglés
  en: {
    welcome: "Welcome",
    enter: "Enter",
    language: "Language",
    selectLanguage: "Select language",
    spanish: "Spanish",
    english: "English",
    french: "French",
    german: "German",
    appName: "My first Android project",
  },
  // Francés
  fr: {
    welcome: "Bienvenue",
    enter: "Entrer",
    language: "Langue",
    selectLanguage: "Sélectionner la langue",
    spanish: "Espagnol",
    english: "Anglais",
    french: "Français",
    german: "Allemand",
    appName: "Mon premier projet Android",
  },
  // Alemán
  de: {
    welcome: "Willkommen",
    enter: "Betreten",
    language: "Sprache",
    selectLanguage: "Sprache auswählen",
    spanish: "Spanisch",
    english: "Englisch",
    french: "Französisch",
    german: "Deutsch",
    appName: "Mein erstes Android-Projekt",
  },
};

const i18n = new I18n(translations);

// Detectar idioma del dispositivo automáticamente
const deviceLocale = Localization.getLocales()[0]?.languageCode ?? "es";
const supportedLocales = ["es", "en", "fr", "de"];

// Si el idioma del dispositivo es soportado, usarlo; si no, usar español por defecto
i18n.locale = supportedLocales.includes(deviceLocale) ? deviceLocale : "es";
i18n.enableFallback = true;
i18n.defaultLocale = "es";

export { i18n, supportedLocales };
