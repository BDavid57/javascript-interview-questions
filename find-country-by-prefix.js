const data= [
  ['RO', '40'],    // Romania
  ['DE', '49'],    // Germany
  ['FR', '33'],    // France
  ['IT', '39'],    // Italy
  ['ES', '34'],    // Spain
  ['GB', '44'],    // United Kingdom
  ['NL', '31'],    // Netherlands (replacing US)
  ['SE', '46'],    // Sweden (replacing Canada)
  ['EE', '372'],   // Estonia
  ['BS', '1242']   // Bahamas (4-digit prefix)
];

const byCode = Object.fromEntries(data.map(([cc, code]) => [code, [cc, code]]));

function getCountryByNumber(phone) {
  for (const len of [4, 3, 2]) {
    if (phone.length >= len) {
      const prefix = phone.slice(0, len);
      const hit = byCode[prefix];
      if (hit) return hit;
    }
  }

  return null;
}

const info = getCountryByNumber('40712345678');
console.log(info)
console.log(byCode)



// Lunar pay hash tables solution
const basePrefixesByCode = data.reduce(
  (acc, [cc, code]) => {
    acc[code] = [cc, code];
    return acc;
  },
  {}
);
console.log(basePrefixesByCode)

const prefixesByCode = {
  ...basePrefixesByCode,
  ['1']: ['US', '1'],
};
console.log(prefixesByCode)

const items = [
  { id: 1, name: "Item One", price: 10 },
  { id: 2, name: "Item Two", price: 20 },
  { id: 3, name: "Item Three", price: 30 },
  { id: 4, name: "Item Four", price: 40 },
  { id: 5, name: "Item Five", price: 50 }
];

const hashTable = {}

items.forEach((item) => hashTable[item.name] = item)

console.log(hashTable)
