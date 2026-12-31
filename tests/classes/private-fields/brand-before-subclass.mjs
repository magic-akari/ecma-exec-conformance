const results = [];

class Base {
  #token;

  constructor(other) {
    results.push(#token in other);
  }
}

class Derived extends Base {
  #extra = null;
}

new Base(new Base({}));
export default results;
