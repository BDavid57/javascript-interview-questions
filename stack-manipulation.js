// A stack manipulation / Towers-of-Hanoi–style puzzle:

// You have three stacks: A, B, C
// Each list represents boxes from bottom → top
// You can only move the top box
// A command is "X Y" meaning move top box from stack X → stack Y
// Final goal: all boxes on stack A ordered by size (largest at bottom)

// A reliable strategy is:
// Determine the correct final order (largest → smallest).
// Place boxes onto A from largest to smallest.
// To move a target box:
// Find which stack it is in.
// Move any boxes above it to the other stacks.
// Move the target box to A.
// Since we place largest first, smaller boxes can safely go on top later.

function solve(boxesA, boxesB, boxesC) {
  const stacks = {
    A: [...boxesA],
    B: [...boxesB],
    C: [...boxesC],
  };

  const moves = [];

  function move(from, to) {
    const box = stacks[from].pop();
    stacks[to].push(box);
    moves.push(`${from} ${to}`);
  }

  function findBox(target) {
    for (const key of ["A", "B", "C"]) {
      if (stacks[key].includes(target)) return key;
    }
  }

  const allBoxes = [...boxesA, ...boxesB, ...boxesC];
  const sorted = [...allBoxes].sort((a, b) => b - a); 

  for (const target of sorted) {
    let location = findBox(target);

    while (stacks[location][stacks[location].length - 1] !== target) {
      const top = stacks[location][stacks[location].length - 1];
      const dest = ["A", "B", "C"].find(
        (s) => s !== location && stacks[s][stacks[s].length - 1] !== target
      );
      move(location, dest);
    }

    if (location !== "A") {
      move(location, "A");
    }
  }

  console.log(moves)
  return moves;
}

solve(
  [3],     // A
  [2,5],     // B
  [1,4]      // C
);
