const cells = [];
for (let i = 0; i < 2; i++) {
  class Cell {
    #value = i;
    read() {
      return this.#value;
    }
  }
  cells.push(new Cell());
}

export default cells.map(cell => cell.read());
