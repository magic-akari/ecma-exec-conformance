async function collect(values) {
  const seen = [];
  outer: inner: for await (const value of values) {
    if (value === 1) continue outer;
    if (value === 2) break inner;
    seen.push(value);
  }
  return seen;
}

export default collect([0, 1, 2, 3]);
