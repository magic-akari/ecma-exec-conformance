const key = 4;

function read(value = key) {
  const key = value + 1;
  return key;
}

export default [read(), read(7)];
