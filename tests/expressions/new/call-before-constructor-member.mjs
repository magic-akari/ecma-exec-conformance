class Item {}

class Factory {
  #types = { Item };
  create() {
    return new this.#types.Item();
  }
}

export default [new Factory().create() instanceof Item];
