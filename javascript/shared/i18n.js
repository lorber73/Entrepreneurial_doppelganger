import de from "../../locales/de.js";
import fr from "../../locales/fr.js";

const languages = {
  de,
  fr
};

let currentLanguage = "de";

export const initLanguage = () => {
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const savedLang = localStorage.getItem("lang");
  const browserLang = navigator.language
    .split("-")[0];

  const lang = urlLang || savedLang || browserLang || "de";
  setLanguage(lang);
}

export const setLanguage = (lang) => {
  if (!languages[lang]) return;
  currentLanguage = lang;
  localStorage.setItem("lang", lang);
  const url = new URL(window.location);
  url.searchParams.set("lang", lang);
  window.history.replaceState({}, "", url);
  updateTranslations();
}

export const getLanguage = () => {
  return currentLanguage;
}

export const t = (key, variables = {}) => {
  const dictionary = languages[currentLanguage];
  let text = dictionary[key] ?? key;
  Object.entries(variables).forEach(([name, value]) => {
    text = text.replace(
      `{{${name}}}`,
      value
    );
  });
  return text;
}

export const updateTranslations = () => {
  const dictionary = languages[currentLanguage];
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );
  let node;
  while ((node = walker.nextNode())) {
    const original = node.__originalText ?? node.textContent;
    if (!node.__originalText) { node.__originalText = original; }
    const trimmed = original.trim();
    if (!trimmed) { continue; }
    const translated = dictionary[trimmed];
    if (translated) {
      node.textContent = node.textContent.replace(
        trimmed,
        translated
      );
    } else {
      node.textContent = original;
    }
  }
}

