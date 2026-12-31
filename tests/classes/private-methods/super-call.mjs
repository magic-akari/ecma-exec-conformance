class Base {
  value() {
    return 3;
  }
}

class Item extends Base {
  read() {
    return this.#get();
  }

  #get() {
    return super.value();
  }
}

export default new Item().read();
