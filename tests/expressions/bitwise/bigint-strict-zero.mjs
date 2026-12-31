function classify(left, right) {
  if ((left | right) === 0) return "number zero";
  return "other";
}

export default [classify(0, 0), classify(0n, 0n)];
