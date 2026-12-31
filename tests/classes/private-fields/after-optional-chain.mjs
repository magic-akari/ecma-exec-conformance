class Item {
  #value = 3;

  read() {
    return this?.next.#value;
  }
}

const item = new Item();
item.next = item;
export default [item.read(), item.read.call(null)];
