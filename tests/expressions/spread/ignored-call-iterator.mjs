function discard() {}

const values = new Set([4, 8]).values();
discard(...values);
export default [values.next().done];
