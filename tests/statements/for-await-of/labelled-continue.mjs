async function* rows() {
  yield 1;
  yield 2;
}

export default (async () => {
  const trace = [];
  outer: for await (const row of rows()) {
    trace.push(row);
    continue outer;
  }
  return trace;
})();
