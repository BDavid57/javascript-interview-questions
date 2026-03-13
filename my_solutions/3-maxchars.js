// --- Directions
// Given a string, return the character that is most
// commonly used in the string.
// --- Examples
// maxChar("abcccccccd") === "c"
// maxChar("apple 1231111") === "1"

function maxChar(str) {
  const charMap = {}
  let max = 0
  let maxChar = ''

  for(let i = 0; i < str.length; i++) {
    charMap[str[i]] = charMap[str[i]] + 1 || 1
  }

  // for(let val of str) {
  //   charMap[val] = charMap[val] + 1 || 1
  // }

  for(let key in charMap) {
    if(charMap[key] > max) {
      max = charMap[key]
      maxChar = key
    }
  }

  return maxChar
}

console.log(maxChar("apple 1231111"))
