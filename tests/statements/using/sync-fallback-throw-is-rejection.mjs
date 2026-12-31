async function run() {
  const trace = [];
  const turn = Promise.resolve().then(() => trace.push("turn"));
  try {
    await using resource = {
      [Symbol.dispose]() {
        trace.push("dispose");
        throw null;
      }
    };
  } catch {
    trace.push("catch");
  }
  await turn;
  return trace;
}

export default run();
