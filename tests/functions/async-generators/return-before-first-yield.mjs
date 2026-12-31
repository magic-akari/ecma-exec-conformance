async function* source() {
  yield 4;
}

async function* relay(input, emit) {
  for await (const value of input) {
    if (!emit) return;
    yield value;
  }
}

async function collect(emit) {
  const seen = [];
  for await (const value of relay(source(), emit)) seen.push(value);
  return seen;
}

async function run() {
  return [await collect(true), await collect(false)];
}

export default run();
