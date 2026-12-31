class Stream {
  item = 4;
  *[Symbol.iterator]() {
    yield this.item;
  }
}

export default [...new Stream()];
