// --- Directions
// Given an integer, return an integer that is the reverse
// ordering of numbers.
// --- Examples
//   reverseInt(15) === 51
//   reverseInt(981) === 189
//   reverseInt(500) === 5
//   reverseInt(-15) === -51
//   reverseInt(-90) === -9

function reverseInt(n) {
  return Number(String(n).split('').reverse().join(''))
}

console.log(reverseInt(981))


const altReverseInt = (n) => {
  const strInt = String(n);

  let result = '';

  for(let i = 0; i < strInt.length; i++) {
    result = strInt[i] += result;
  }

  return Number(result);
}

console.log(altReverseInt(981))
