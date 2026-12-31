function read({ rows: [{ id, ...rest }] }) {
  return [id, rest];
}

export default read({ rows: [{ id: 1, size: 2 }] });
