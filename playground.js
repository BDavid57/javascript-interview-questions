/**
 * Split a string into [prefix, longestRun, suffix].
 * If there are several equally long runs, the first one wins.
 */
const extractLongestStr = (str = '') => {
  if (str.length === 0) return ['', '', ''];

  // Track the longest run’s start index and length
  let bestStart = 0;
  let bestLen   = 1;

  // Track the *current* run
  let runStart  = 0;

  for (let i = 1; i <= str.length; i++) {
    // End of run whenever the char changes *or* we’re past the end
    if (str[i] !== str[i - 1]) {
      const runLen = i - runStart;
      if (runLen > bestLen) {
        bestLen  = runLen;
        bestStart = runStart;
      }
      runStart = i;       // start a new run
    }
  }

  const prefix   = str.slice(0, bestStart);
  const longest  = str.slice(bestStart, bestStart + bestLen);
  const suffix   = str.slice(bestStart + bestLen);
  return [prefix, longest, suffix];
};

console.log(extractLongestStr('ABCDDDEFGHI'))


const memoizeFunction = () => {
  const cache = {};

  const addTo256 = (num) => {
    if (num in cache) {
      return cache[num];
    }

    const result = num + 256;
    cache[num] = result;
    return result;
  };
  
  for(key in cache) {
    console.log(key, cache[key])
  }

  return addTo256;
};

const test = memoizeFunction();

console.log(test(44));

