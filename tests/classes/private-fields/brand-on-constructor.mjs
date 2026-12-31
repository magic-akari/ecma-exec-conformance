class Token {
  #instance;
  static #shared;
  static flags() {
    return [#instance in Token, #shared in Token];
  }
}

export default Token.flags();
