function registry() {
  return { types: { Item } };
}

function Item(id) {
  return { id: new.target ? id : -1 };
}

const item = new (registry().types.Item)(3);
export default [item.id];
