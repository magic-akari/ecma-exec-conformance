async function run() {
  const trace = [];
  block: {
    await 1;
    break block;
  }
  trace.push("after");
  return trace;
}

export default run();
