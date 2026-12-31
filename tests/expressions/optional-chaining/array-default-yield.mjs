function* read(source) {
  const [value = source.open()?.add(yield "input")] = [];
  return value;
}

let calls = 0;
const source = {
  item: { base: 5, add(n) { return this.base + n; } },
  open() {
    calls++;
    return this.item;
  }
};

const it = read(source);
const first = it.next();
const last = it.next(3);
source.item = null;
const skipped = read(source).next();
export default [first.value, last.value, skipped.done, skipped.value === undefined, calls];
