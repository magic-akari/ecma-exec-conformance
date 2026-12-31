function choose(value) {
  return (value ?? 4) || 9;
}

export default [choose(0), choose(null)];
