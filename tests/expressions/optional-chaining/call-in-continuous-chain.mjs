function read(row) {
  return row?.get();
}

const row = {
  value: 2,
  get() {
    return this.value;
  }
};

export default [read(null) === undefined, read(row)];
