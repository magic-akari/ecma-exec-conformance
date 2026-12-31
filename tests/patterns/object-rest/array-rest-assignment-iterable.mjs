const values = new Set([2, 3]);
let calls = 0;
function source() {
  calls++;
  return values;
}

let first, rest;
const result = ([...{ 0: first, ...rest }] = source());

export default [result === values, calls, first, rest];
