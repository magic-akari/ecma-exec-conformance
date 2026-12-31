async function* totals() {
  for await (const row of [{ a: 1 }, { b: 2 }]) {
    yield (row.a ?? 0) + (row.b ?? 0);
  }
}

async function run() {
  const values = [];
  for await (const total of totals()) values.push(total);
  return values;
}

export default run();
