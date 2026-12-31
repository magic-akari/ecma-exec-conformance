const trace = [];

async function run() {
  const rows = {
    [Symbol.asyncIterator]() {
      let count = 0;
      return {
        async next() {
          if (++count === 2) throw new Error();
          return { value: count };
        },
        async return() {
          trace.push("close");
        }
      };
    }
  };

  for await (let row of rows) {
    trace.push(row);
  }
}

export default run().catch(error => [trace, error.name]);
