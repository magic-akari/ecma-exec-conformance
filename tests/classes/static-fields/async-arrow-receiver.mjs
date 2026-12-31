function makeReader() {
  class Reader {
    static value = 5;
    static read = async () => [this.value];
  }
  return Reader.read;
}

const read = makeReader.call({ value: 8 });
export default read();
