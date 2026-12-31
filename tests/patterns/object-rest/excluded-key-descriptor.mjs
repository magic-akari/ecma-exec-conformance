const source = new Proxy({ id: 1, size: 2 }, {
  getOwnPropertyDescriptor(target, key) {
    if (key === "id") delete target.size;
    return Reflect.getOwnPropertyDescriptor(target, key);
  },
});

const { id, ...rest } = source;
export default [id, rest];
