function read([{ id, ...rest }, { count }]) {
  return [id, rest.size, count];
}

export default read([{ id: 1, size: 2 }, { count: 3 }]);
