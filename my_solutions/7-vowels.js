// --- Directions
// Write a function that returns the number of vowels
// used in a string.  Vowels are the characters 'a', 'e'
// 'i', 'o', and 'u'.
// --- Examples
//   vowels('Hi There!') --> 3
//   vowels('How are you?') --> 5
//   vowels('Coding Money') --> 4
//   vowels('why?') --> 0 

function vowels(str) {
  const vowels = ['a', 'e', 'i', 'o', 'u']
  let maxVowel = 0

  for(let value of str) {
    if(vowels.includes(value)) maxVowel += 1
  }

  return maxVowel
}

console.log(vowels('Coding Money'));
