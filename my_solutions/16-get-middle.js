// You are going to be given a word. Your job is to return the middle character of the word. 
// If the word's length is odd, return the middle character. If the word's length is even, return the middle 2 characters.

// getMiddle("test") should return "es"
// getMiddle("testing") should return "t"

function getMiddle(s){
  if(s.length % 2 === 1) return s[(s.length - 1) / 2]

  return s[(s.length/2) - 1] + s[s.length/2]
}

console.log(getMiddle("testing"))


// Alt 
// function getMiddle(s){
//   if(s.length % 2 === 1) {
//     return s.slice((s.length - 1) / 2, ((s.length - 1) / 2) + 1)
//   }
  
//   return s.slice((s.length / 2) - 1, (s.length / 2) + 1)
// }
