class Box {
  #\u{76}alue = 3;
  read() {
    return this.#value;
  }
}

export default [new Box().read()];
