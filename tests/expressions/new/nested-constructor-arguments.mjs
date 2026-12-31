function Factory() {
  return function (size) {
    this.size = size;
  };
}

const item = new (new Factory)(9);
export default [item.size];
