class Stream {
  items = new Set();
  *[Symbol.iterator]() {
    yield* this.items;
  }
}

const stream = new Stream();
stream.items.add(4);
export default [...stream];
