function label({ id, ...row }, name = id) {
  return [name, row.size];
}

export default label({ id: "a", size: 3 });
