// --- Directions
// Given a string, return true if the string is a palindrome
// or false if it is not.  Palindromes are strings that
// form the same word if it is reversed. 

// --- Examples:
//   palindrome("kayak") === true
//   palindrome("madam") === true
//   palindrome("codingmoney") === false

function palindrome(str) {
  const reversedStr = str.split('').reverse().join('')

  if(str === reversedStr) return true

  return false
}

console.log(palindrome("madasdasaam"))
console.log(palindrome("madam"))



const altPalindrome = (str) => {
  let result = '';
  
  for(let i = 0; i < str.length; i++) {
    result = str[i] += result;
  }
  
  if(result === str) return true;
  
  return false;
}

console.log(altPalindrome("madasdasaam"))
console.log(altPalindrome("madam"))
