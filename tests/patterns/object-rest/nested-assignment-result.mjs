const row = { info: { id: 4 } };
let copy;
const result = ({ info: { ...copy } } = row);

export default [result === row, copy !== row.info, copy.id];
