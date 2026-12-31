class Item {
  read() {
    return [this.#first(), this.#switch()];
  }

  #switch() {
    return 2;
  }

  #first() {
    return 1;
  }
}

export default new Item().read();
