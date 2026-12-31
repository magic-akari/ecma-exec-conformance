const types = [];
for (let i = 0; i < 2; i++) {
  class Cell {
    #value = i;
    static has(item) {
      return #value in item;
    }
  }
  types.push(Cell);
}

const item = new types[0]();
export default types.map(Type => Type.has(item));
