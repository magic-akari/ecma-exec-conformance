const order = [];
function key(name) {
  order.push(name);
  return name;
}

const data = { row: { id: 2, size: 4 }, page: 6 };
const {
  [key("row")]: { [key("id")]: id, ...other },
  [key("page")]: page,
} = data;

export default [order, id, other.size, page];
