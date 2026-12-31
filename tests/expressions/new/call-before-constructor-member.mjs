class Item {}

function load() {
  return { Item };
}

const item = new (load()).Item();
export default [item instanceof Item];
