function overflow(Infinity) {
  return 1e500 > 1000;
}

export default [overflow(0)];
