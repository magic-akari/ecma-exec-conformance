class Picker {
  #key = "size";
  read(record) {
    const { [this.#key]: value } = record;
    return value;
  }
}

export default [new Picker().read({ size: 9 })];
