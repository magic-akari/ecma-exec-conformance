class Item {
  static {
    super.value = 0;
  }
}

export default [Object.hasOwn(Item, "value"), Item.value];
