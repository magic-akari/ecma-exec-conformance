function* label() {
  return `left:${yield}:right`;
}

const it = label();
const start = it.next();
const end = it.next("middle");
export default [start.done, start.value === undefined, end.value];
