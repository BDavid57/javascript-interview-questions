// Check if every opening bracket has a matching closing bracket in the right order.

// Input:  "()[]{}"
// Output: true
// Input:  "()[]{"
// Output: false

const checkMatchingBrackets = (input) => {
  let openBrackets = 0;
  let closingBrackets = 0;

  for(let i = 0; i < input.length; i++){
    if(input[i] === '(' || input[i] === '[' || input[i] === '{') {
      openBrackets ++
    } 
    if(input[i] === ')' || input[i] === ']' || input[i] === '}') {
      closingBrackets ++
    }
  }

  if(openBrackets === closingBrackets) return true;

  return false
}

console.log(checkMatchingBrackets("()[]{}"))
