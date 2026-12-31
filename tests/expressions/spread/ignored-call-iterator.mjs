export default (function () {
  function discard() {}
  const values = [4, 8][Symbol.iterator]();
  discard(...values);
  return [values.next().done];
})();
