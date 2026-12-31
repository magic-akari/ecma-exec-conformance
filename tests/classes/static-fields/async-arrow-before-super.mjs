class Base {}

class Derived extends Base {
  constructor() {
    class Reader {
      static read = async () => [5];
    }
    const pending = Reader.read();
    super();
    this.result = pending;
  }
}

export default new Derived().result;
