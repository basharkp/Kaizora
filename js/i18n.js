import en from './locales/en.js';
import ml from './locales/ml.js';

const dictionaries = { en, ml };
const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
let language = 'en';

export function getLanguage() { return language; }

export function setLanguage(value) {
  language = has(dictionaries, value) ? value : 'en';
  document.documentElement.lang = language;
}

export function text(key) {
  if (has(dictionaries[language], key)) return dictionaries[language][key];
  console.warn('Missing interface translation:', language, key);
  return has(en, key) ? en[key] : key;
}

// All copy is text, never interpreted as markup. Fallbacks disclose their language.
export function translateElement(element, key, attribute) {
  const missing = !has(dictionaries[language], key);
  const value = text(key);
  if (attribute) {
    element.setAttribute(attribute, missing ? `${text('settings.missingTranslation')} ${value}` : value);
  } else {
    element.removeAttribute('lang');
    if (missing) {
      // Native options accept text only. Keep the value stable and mark the
      // entire English fallback correctly, including its plain-text notice.
      if (element.tagName === 'OPTION') {
        element.lang = 'en';
        element.textContent = `${en['settings.missingTranslation']} ${value}`;
        return;
      }
      const fallback = document.createElement('span');
      fallback.lang = 'en';
      fallback.textContent = value;
      element.replaceChildren(document.createTextNode(`${text('settings.missingTranslation')} `), fallback);
    } else element.textContent = value;
  }
}

export function translateShell() {
  document.querySelectorAll('[data-text]').forEach(element => translateElement(element, element.dataset.text));
  document.querySelectorAll('[data-aria]').forEach(element => translateElement(element, element.dataset.aria, 'aria-label'));
  document.querySelector('.translation-note').hidden = language !== 'ml';
}

export function copy(tag, key, className) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  translateElement(element, key);
  return element;
}
