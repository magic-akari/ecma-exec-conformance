async function* source() {
  yield Promise.resolve(2);
  yield 3;
}

async function* relay() {
  yield* source();
}

async function run() {
  const values = [];
  for await (const value of relay()) values.push(value);
  return values;
}

export default run();
