// Minimal transliteration map for common non-ASCII characters.
// Extend as needed; kept small on purpose (this is a "tiny" library).
module.exports = {
  à: "a", á: "a", â: "a", ä: "a", ã: "a", å: "a",
  è: "e", é: "e", ê: "e", ë: "e",
  ì: "i", í: "i", î: "i", ï: "i",
  ò: "o", ó: "o", ô: "o", ö: "o", õ: "o",
  ù: "u", ú: "u", û: "u", ü: "u",
  ñ: "n", ç: "c", ß: "ss",
  æ: "ae", œ: "oe",
  "€": "euro", "£": "pound", "$": "dollar", "&": "and", "@": "at",
};
