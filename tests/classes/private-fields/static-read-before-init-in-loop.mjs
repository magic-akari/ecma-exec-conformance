const log = [];
for (const n of [1, 2]) {
  class Counter {
    static before = Counter.read();
    static #count = n;
    static read() {
      try {
        return Counter.#count;
      } catch (error) {
        return error.name;
      }
    }
  }
  log.push([Counter.before, Counter.read()]);
}
export default log;
