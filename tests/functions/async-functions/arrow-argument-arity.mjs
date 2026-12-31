function arity(callback) {
  return callback.length;
}

const stored = async (a, b, c) => 0;
export default [stored.length, arity(async (a, b, c) => 0)];
