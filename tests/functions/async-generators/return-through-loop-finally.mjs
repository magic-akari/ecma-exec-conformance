const events = [];

async function* batches() {
  for (let i = 0; i < 2; i++) {
    const read = () => i;
    events.push(["open", read()]);
    try {
      yield read();
    } finally {
      await null;
      events.push(["close", i]);
    }
  }
}

async function run() {
  const iter = batches();
  await iter.next();
  const result = await iter.return(7);
  return [result.value, result.done, events];
}

export default run();
