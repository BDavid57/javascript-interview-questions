// --- Directions
// Write a function that accepts a string.  The function should
// capitalize the first letter of each word in the string then
// return the capitalized string.
// --- Examples
//   capitalize('this is mukhtar from coding money') --> 'This Is Mukhtar From Coding Money'
//   capitalize('what is titlecase?') --> 'What Is Titlecase?'
//   capitalize('titles of books, movies, songs, plays and other works') --> 'Titles Of Books, Movies, Songs, Plays And Other Works'

function capitalize(str) {
  // return str.split(' ').map(el => el[0].toUpperCase() + el.slice(1)).join(' ');

  let result = '';
  const arrStr = str.split(' ');

  for(let i = 0; i < arrStr.length; i++) {
    if(arrStr[i] === ',') {
      result = result += arrStr[i]
    } else {
      result = result += (arrStr[i][0].toUpperCase() + arrStr[i].slice(1) + " ")
    }
  }

  return result;
}

console.log(capitalize('this is mukhtar from coding money'));
