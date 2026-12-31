function seed() {
  return 1;
}

class Counter {
  initial = seed();

  constructor(seed) {
    this.current = seed;
  }
}

const counter = new Counter(2);
export default [counter.initial, counter.current];
