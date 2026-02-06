//~ Assignment 7 ~//

// **** Bonus **** //

var romanToInt = function (roman) {
  if (roman.length >= 1 && roman.length <= 15) {
    const romanToInt = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000,
    };
    let total = 0;
    for (let i = 0; i < roman.length; i++) {
      if (romanToInt[roman[i]] < romanToInt[roman[i + 1]]) {
        total -= romanToInt[roman[i]];
      } else {
        total += romanToInt[roman[i]];
      }
    }
    return total;
  } else {
    return "roman length must be between 1 and 15";
  }
};

const romanRegex = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;
function isValidRoman(roman) {
  return romanRegex.test(roman);
}

isValidRoman("III") ? console.log(romanToInt("III")) : "";
isValidRoman("LVIII") ? console.log(romanToInt("LVIII")) : "";
isValidRoman("MCMXCIV") ? console.log(romanToInt("MCMXCIV")) : "";
isValidRoman("IIII") ? console.log(romanToInt("IIII")) : "";
isValidRoman("MMMM") ? console.log(romanToInt("MMMM")) : "";
isValidRoman("ABC") ? console.log(romanToInt("ABC")) : "";
