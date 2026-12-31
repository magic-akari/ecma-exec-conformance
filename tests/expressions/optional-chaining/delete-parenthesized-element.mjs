let calls = 0;
function remove(row) {
  return delete (row?.[calls++]);
}

const row = { 0: 5 };
export default [remove(null), remove(row), calls, 0 in row];
