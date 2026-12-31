const rows = [];
for (const key of ["left", "right"]) {
  rows.push(class {
    [key] = 1;
  });
}

export default rows.map(Row => Object.keys(new Row())[0]);
