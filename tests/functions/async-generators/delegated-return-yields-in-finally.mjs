async function* source() {
  try {
    yield 1;
  } finally {
    yield 2;
  }
}

async function* relay() {
  yield* source();
}

const iterator = relay();
export default (async function () {
  const first = await iterator.next();
  const closing = await iterator.return();
  const end = await iterator.next();
  return [first.value, closing.done, closing.value === 2, end.done];
})();
