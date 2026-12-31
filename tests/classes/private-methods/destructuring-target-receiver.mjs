const log = [];

class Cell {
  #value;

  #target() {
    log.push("target");
    return this;
  }

  #key() {
    log.push("key");
    return "item";
  }

  write() {
    ({ [this.#key()]: this.#target().#value } = { item: 4 });
    return this.#value;
  }
}

export default [new Cell().write(), log];
