let next = { size: 1 };
const source = {
  get id() {
    next = { size: 2 };
    return 3;
  }
};

const result = { ...source, ...next };
export default [result.id, result.size];
