// Complete the solution so that it returns true if the first argument(string) passed in ends with the 2nd argument (also a string).

// solution('abc', 'bc') // returns true
// solution('abc', 'd') // returns false

function solution(str, ending){
  if(ending === '') return true
  
  const compareStr = str.slice('-' + ending.length)
  
  if(ending === compareStr) return true
  
  return false
}


// Alt

// function solution(str, ending) {
//   let temp = '';

//   if(str.includes(ending[0])) {
//     temp = str.slice(0, str.indexOf(ending[0])) + ending;
//   }

//   if(str === temp) return true;

//   return false
// }
