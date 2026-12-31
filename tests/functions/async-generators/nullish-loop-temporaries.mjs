async function* rows() {
  yield { count: 1 };
  yield { count: 2, limit: 1 };
}

async function* accepted() {
  for await (const row of rows()) {
    if ((row.count ?? 0) <= (row.limit ?? 2)) yield row.count;
  }
}

async function run() {
  const values = [];
  for await (const count of accepted()) values.push(count);
  return values;
}

export default run();
