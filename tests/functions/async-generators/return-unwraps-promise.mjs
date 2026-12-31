async function* rows() {
  yield* [1];
  return 3;
}

async function run() {
  const iterator = rows();
  const first = await iterator.next();
  const end = await iterator.return(Promise.resolve(2));
  return [first.value, end.done, end.value === 2];
}

export default run();
