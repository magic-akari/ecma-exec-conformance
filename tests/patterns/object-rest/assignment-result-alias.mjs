let item = { id: 4, label: "book" };
let id;
const result = ({ id, ...item } = item);

export default [result === item, result.id, id, item.label];
