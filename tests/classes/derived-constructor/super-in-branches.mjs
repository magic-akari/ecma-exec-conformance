class List extends Array {
  constructor(...items) {
    if (true) {
      super(...items);
    } else {
      super(...items);
    }
  }

  label = "items";
}

const list = new List(2, 3);
export default [list.label, list.length, list[0]];
