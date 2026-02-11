// js/normalize_text.js
window.TextNormalizer = {
  normalize(text) {
    return text
      .replace(/\r?\n+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
};
