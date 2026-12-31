class Reader {
  get
  *items() {
    yield 4;
  }
}

const reader = new Reader();
export default [Object.hasOwn(reader, "get"), reader.items().next().value];
