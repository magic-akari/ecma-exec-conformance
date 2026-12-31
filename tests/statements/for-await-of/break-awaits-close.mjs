async function run() {
  const trace = [];
  let done = false;
  const rows = {
    [Symbol.asyncIterator]() {
      return this;
    },
    async next() {
      const result = { value: 3, done };
      done = true;
      return result;
    },
    async return() {
      await 0;
      trace.push("closed");
      return { done: true };
    }
  };
  for await (const row of rows) {
    trace.push(row);
    break;
  }
  trace.push("after");
  return trace;
}

export default run();
