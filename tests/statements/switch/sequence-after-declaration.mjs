const log = [];
const item = { size: 3 };
let total = 1;
switch (item.size) {
  case 3:
    var current = item;
    (total += current.size), log.push(total);
}
export default [total, log];
