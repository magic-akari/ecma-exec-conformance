const read = (function (...items) {
  return () => items;
})(4);

const first = read();
first.push(7);
export default [first === read(), read().length];
