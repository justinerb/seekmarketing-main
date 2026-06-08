/**
 * Determine Text Color base on HEX Code
 *
 * @param hexcolor
 * @returns {string|null}
 */
export const getContrastTextColor = (hexcolor) => {
  if (!hexcolor) return null;

  if (hexcolor.startsWith('#')) {
    hexcolor = hexcolor.slice(1);
  }

  if (hexcolor.length === 3) {
    hexcolor = hexcolor[0] + hexcolor[0] + hexcolor[1] + hexcolor[1] + hexcolor[2] + hexcolor[2];
  }

  const r = parseInt(hexcolor.substr(0, 2), 16);
  const g = parseInt(hexcolor.substr(2, 2), 16);
  const b = parseInt(hexcolor.substr(4, 2), 16);

  return ((r * 0.2126 + g * 0.7152 + b * 0.0722) > 128) ? 'black' : 'white';
}

/**
 * Generate Random Hex Color
 *
 * @returns {string}
 */
export const getRandomColor = () => {
  let letters = '0123456789ABCDEF';
  let color = '#';

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

/**
 * Validate International Number
 *
 * @param {any} phone
 * @param {boolean} strict
 * @returns {boolean}
 * @usage
 *
 * ```js
 * const phone = "+44-415-366-1234" // 639159147684 or +1617687372
 * if (validatePhone(phone) === false) console.log('Invalid Phone')
 * ```
 */
export const validatePhone = (phone, strict = true) => {
  // Works with (local): 888 400 5485
  const local_strict_10_digit = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
  // Works with: 400 5485
  const local_7_digit = /^\d{3}[-.\s]?\d{4}$/;
  // Works with: 011 888 400 5485, +1 888 400 5485 spaces are optional
  const international_digit = /^\+((?:9[679]|8[035789]|6[789]|5[90]|42|3[578]|2[1-689])|9[0-58]|8[1246]|6[0-6]|5[1-8]|4[013-9]|3[0-469]|2[70]|7|1)(?:\W*\d){0,13}\d$/;

  if (strict) {
    return international_digit.exec(phone) !== null;
  }

  if (local_7_digit.exec(phone) !== null)
    return true;
  else if (local_strict_10_digit.exec(phone) !== null)
    return true;
  else if (international_digit.exec(phone) !== null)
    return true;

  return false;
}

/**
 * Validate Proper Name
 *
 * @param name
 * @returns {boolean}
 */
export const validateName = (name) => {
  const rx = /^[a-zA-Z ]{2,30}\s[a-zA-Z ]{3,30}$/;

  return typeof(name) !== 'undefined' && rx.exec(name) !== null;
}

/**
 * Insert Space before Capitals
 *
 * @param {string} text 
 * @returns string
 * @usage
 * ```js
 * let title = spaceCaps('SeekMarketingPartners');
 * // output: Seek Marketing Partners
 * ```
 */
export const spaceCaps = (text) => {
  if (text === 'undefine' || text === null || text === '') return text;
  return text.replace(/([A-Z]+)/g, ' $1').trim()
}