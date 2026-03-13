// --- Directions
// Write a function that accepts a positive number N.
// The function should console log a step shape
// with N levels using the # character.  Make sure the
// step has spaces on the right hand side!
// --- Examples
//   steps(2)
//       '# '
//       '##'
//   steps(3)
//       '#  '
//       '## '
//       '###'
//   steps(4)
//       '#   '
//       '##  '
//       '### '
//       '####'

function steps(n) {
  for (let row = 1; row <= n; row++) {
    let line = '';

    for (let col = 1; col <= n; col++) {
      line += col <= row ? '#' : ' ';
    }

    console.log(line);
  }
}

steps(3)

// Alt
function steps(n) {
   for (let row = 0; row < n; row++) {
    console.log('#'.repeat(row + 1) + ' '.repeat(n - row - 1));
  }
}
