const account = {
  base: 10,
  add(value) {
    return this.base + value;
  }
};

function* read() {
  return account.add(yield 2);
}

const iter = read();
const first = iter.next();
account.add = () => -1;
export default [first.value, iter.next(3).value];
