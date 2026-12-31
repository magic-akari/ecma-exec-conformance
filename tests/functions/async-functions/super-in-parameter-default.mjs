class Base {
  read() {
    return this.value;
  }
}

class Derived extends Base {
  async get(value = super.read()) {
    return [value];
  }
}

const instance = new Derived();
instance.value = 4;
export default instance.get();
