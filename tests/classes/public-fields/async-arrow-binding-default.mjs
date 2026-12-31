class Base {
  read(value) {
    return value;
  }
}

class Item extends Base {
  value = 3;

  resolve = async options => {
    const { value = this.value } = options;
    return this.read(value);
  };
}

export default new Item().resolve({});
