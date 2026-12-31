const log = [];
class Cell {
  get #value() {
    log.push("read");
    return 3;
  }
  inspect() {
    return delete (0, this.#value);
  }
}
const removed = new Cell().inspect();
export default [log, removed];
