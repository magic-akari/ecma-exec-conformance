const values = [];
let copy;
for ([{ ...copy }] of [[{ id: 1 }], [{ id: 2 }]]) {
  values.push(copy.id);
}

export default values;
