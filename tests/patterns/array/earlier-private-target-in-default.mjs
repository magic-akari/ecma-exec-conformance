class Pair {
  #first = 1;

  source() {
    return [8];
  }

  unpack() {
    let second;
    [this.#first, second = this.#first] = this.source();
    return [this.#first, second];
  }
}

export default new Pair().unpack();
