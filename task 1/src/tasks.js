/**
 * Generate a random non-floating number within the range limits.
 * @param {number} min starting of the range
 * @param {number} max end of the range
 * @returns {number} a random number in range of min and max (including min and max).
 * @example random(2,9) => a random number in range (2,3,4,...,9)
 */
const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Removes duplicate values from an array.
 * @param {Array<any>} arr - input array
 * @returns {Array<any>} - new array without duplicates
 * @example removeDuplicates([1,2,2,3]) => [1,2,3]
 */
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

/**
 * Converts a 12-hour AM/PM time format string to a 24-hour time format.
 * @param {string} time - "hh:mm:ssAM" or "hh:mm:ssPM"
 * @returns {string} The converted time in 24-hour format "HH:mm:ss"
 * @example timeConversion("07:45:54PM") => "19:45:54"
 * @example timeConversion("12:00:00AM") => "00:00:00"
 */
function timeConversion(time) {
  let hours = time.substring(0, 2);
  let restOfTime = time.substring(2, time.length - 2);
  let period = time.slice(-2);

  if (period === "PM" && hours !== "12") {
    hours = +hours + 12;
  } else if (period === "AM" && hours === "12") {
    hours = "00";
  }

  return hours + restOfTime;
}

/**
 * Capitalize every word's first character.
 * @param {string} text the string to capitalize
 * @returns {string} capitalized string
 * @example capitalizeTextFirstChar("i'm ahmed ali") => "I'm Ahmed Ali"
 * @example capitalizeTextFirstChar(12) => throw an error
 */
const capitalizeTextFirstChar = (text) => {
  if (typeof text !== "string") throw new Error("parameter must be a string");
  return text
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * Reversing string characters' order
 * @param {string} input The string to reverse.
 * @returns {String} The string after reversing.
 * @example stringReverse("Ali") => "ilA"
 */
function stringReverse(input) {
  return input.toString().split("").reverse().join("");
}

/**
 * Counts the number of vowels in a string.
 * @param {string} str The input string.
 * @returns {number} Number of vowels.
 * @example countVowels("banana") => 3
 */
const countVowels = (str) => {
  if (typeof str !== "string") throw new Error("parameter must be a string");
  return (str.match(/[aeiou]/gi) || []).length;
};

/**
 * Deep clones an object.
 * @param {Object} obj
 * @returns {Object} A new deep copy.
 */
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

module.exports = {
  random,
  removeDuplicates,
  timeConversion,
  capitalizeTextFirstChar,
  stringReverse,
  countVowels,
  deepClone,
};
