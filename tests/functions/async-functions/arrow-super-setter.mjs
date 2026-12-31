class Base {
  set score(value) {
    this.total = value + 1;
  }
}

class Derived extends Base {
  writer() {
    return async value => [super.score = value, this.total];
  }
}

const write = new Derived().writer();
export default write(6);
