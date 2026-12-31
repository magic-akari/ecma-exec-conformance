let calls = 0;
const source = {};
const row = {
  ...source,
  get id() {
    return ++calls;
  }
};

export default [calls, row.id, row.id];
