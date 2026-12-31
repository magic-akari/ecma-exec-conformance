class Pair {
  #first = 1;

  unpack(values) {
    let second;
    [this.#first, second = this.#first] = values;
    return [this.#first, second];
  }
}

export default new Pair().unpack([8]);
