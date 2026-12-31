function* provide() {
  yield 1;
  return ([text]) => text.length;
}

function* read() {
  return (yield* provide())`abc`;
}

const it = read();
export default [it.next().value, it.next().value];
