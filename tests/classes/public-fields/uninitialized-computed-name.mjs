let calls = 0;
function name() {
  calls++;
  return "slot";
}

class Record {
  [name()];
}

const first = new Record();
const second = new Record();
export default [calls, Object.hasOwn(first, "slot"), Object.hasOwn(second, "slot")];
