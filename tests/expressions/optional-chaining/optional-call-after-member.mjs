function read(root) {
  return root?.item.get?.();
}

const item = {
  value: 7,
  get() {
    return this.value;
  },
};

export default [read(undefined), read({ item: {} }), read({ item })];
