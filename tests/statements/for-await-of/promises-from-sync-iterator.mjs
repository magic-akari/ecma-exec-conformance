async function collect() {
  const seen = [];
  const values = [Promise.resolve(3), Promise.resolve(5)];
  for await (const value of values) seen.push(value + 1);
  return seen;
}

export default collect();
