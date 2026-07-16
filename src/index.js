"use strict";

const charmap = require("./charmap");

/**
 * @typedef {Object} SlugOptions
 * @property {string} [separator="-"]  Character used between words.
 * @property {boolean} [lower=true]    Lowercase the result.
 * @property {boolean} [strict=false]  Drop any char not [a-z0-9] after mapping.
 * @property {number} [maxLength]      Truncate the slug (won't cut mid-word).
 */

/** @type {Required<Pick<SlugOptions,"separator"|"lower"|"strict">>} */
const DEFAULTS = { separator: "-", lower: true, strict: false };

function transliterate(input) {
  let out = "";
  for (const ch of input) {
    out += Object.prototype.hasOwnProperty.call(charmap, ch) ? charmap[ch] : ch;
  }
  return out;
}

/**
 * Convert an arbitrary string into a URL-safe slug.
 * @param {string} input
 * @param {SlugOptions} [options]
 * @returns {string}
 */
function slugify(input, options = {}) {
  if (typeof input !== "string") {
    throw new TypeError("slugify: expected a string, got " + typeof input);
  }
  const opts = { ...DEFAULTS, ...options };

  let s = transliterate(input.trim());
  if (opts.lower) s = s.toLowerCase();

  // Normalize accents that weren't in the charmap, then strip combining marks.
  s = s.normalize("NFKD").replace(/[̀-ͯ]/g, "");

  // Replace anything that's not alphanumeric with the separator.
  s = s.replace(/[^a-zA-Z0-9]+/g, opts.separator);

  if (opts.strict) {
    const sep = escapeRegExp(opts.separator);
    s = s.replace(new RegExp(`[^a-zA-Z0-9${sep}]`, "g"), "");
  }

  // Collapse and trim separators.
  s = collapseSeparators(s, opts.separator);

  if (opts.maxLength && s.length > opts.maxLength) {
    s = s.slice(0, opts.maxLength);
    s = collapseSeparators(s, opts.separator); // trim a trailing partial sep
  }
  return s;
}

function collapseSeparators(s, separator) {
  const sep = escapeRegExp(separator);
  return s
    .replace(new RegExp(`${sep}{2,}`, "g"), separator)
    .replace(new RegExp(`^${sep}|${sep}$`, "g"), "");
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = slugify;
module.exports.slugify = slugify;
module.exports.transliterate = transliterate;
