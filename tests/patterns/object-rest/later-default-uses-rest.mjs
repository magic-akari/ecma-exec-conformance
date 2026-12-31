function read({ id, ...rest }, value = rest) {
  return [value === rest, value.size];
}

export default read({ id: 1, size: 2 });
