const log = [];
for (const n of [1, 2]) {
  class Counter {
    static before = this.read();
    static #count = n;
    static read() {
      try {
        return this.#count;
      } catch (error) {
        return error.name;
      }
    }
  }
  log.push([Counter.before, Counter.read()]);
}
export default log;
