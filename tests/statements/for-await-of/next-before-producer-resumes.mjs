async function run() {
  let resolve;
  let step = new Promise(done => { resolve = done; });
  const source = {
    [Symbol.asyncIterator]() {
      return { next: () => step };
    },
  };

  const seen = [];
  const reader = (async () => {
    for await (const value of source) seen.push(value);
  })();

  resolve({ value: 1, done: false });
  step = new Promise(done => { resolve = done; });
  await null;
  resolve({ value: 2, done: false });
  step = Promise.resolve({ done: true });
  await reader;
  return seen;
}

export default run();
