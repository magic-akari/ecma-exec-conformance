let calls = 0;
class Counter {
  #value = 4;
  self() {
    calls++;
    return this;
  }
  step() {
    return [(this.self().#value)++, this.#value, calls];
  }
}

export default new Counter().step();
