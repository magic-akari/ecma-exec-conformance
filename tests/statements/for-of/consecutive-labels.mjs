function collect(values) {
  const seen = [];
  first: second: third: for (const value of values) {
    if (value === 1) continue first;
    if (value === 2) continue second;
    seen.push(value);
    break third;
  }
  return seen;
}

export default collect([1, 2, 3, 4]);
