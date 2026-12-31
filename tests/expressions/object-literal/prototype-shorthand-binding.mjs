function wrap(__proto__, value) {
  {
    let __proto__ = value;
    return { __proto__ };
  }
}

const item = wrap({}, null);

export default [Object.getPrototypeOf(item) === Object.prototype, Object.keys(item)];
