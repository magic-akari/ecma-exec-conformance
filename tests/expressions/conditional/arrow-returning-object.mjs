function make(enabled) {
  const key = "value";
  const values = [3];
  const wrap = n => ({ value: -n });
  const select = enabled
    ? i => ({ [key]: i })
    : i => wrap(values[i]);
  return select;
}
export default [make(true)(2).value, make(false)(0).value];
