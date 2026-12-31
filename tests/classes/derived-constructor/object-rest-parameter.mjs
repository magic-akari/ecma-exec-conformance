class Base {
  constructor(options) {
    this.options = options;
  }
}

class Item extends Base {
  version = 1;

  constructor({ name = "item", ...options }) {
    super(options);
    this.name = name;
  }
}

const item = new Item({ size: 2 });
export default [item.version, item.name, item.options];
