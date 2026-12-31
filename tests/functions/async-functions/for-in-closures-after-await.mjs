const run = async () => {
  const entries = { a: 1, b: 2 };
  const reads = [];
  let release;
  const ready = new Promise(resolve => { release = resolve; });
  for (let key in entries) {
    await null;
    reads.push(ready.then(() => key));
  }
  release();
  return Promise.all(reads);
};

export default run();
