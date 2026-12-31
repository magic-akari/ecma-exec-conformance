function* read(factory) {
  const [value = factory()?.add(yield "input")] = [];
  return value;
}

const it = read(() => ({ base: 5, add(n) { return this.base + n; } }));
const skipped = read(() => null).next();
export default [it.next().value, it.next(3).value, skipped.done];
