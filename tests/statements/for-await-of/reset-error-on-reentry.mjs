async function* read(line) {
  for (let i = 0; i < line.length; i++) {
    if (line[i] === "!") throw new Error();
    yield line[i];
  }
}

async function run() {
  const trace = [];
  for (const line of ["a!", "b"]) {
    let done = false;
    while (!done) {
      try {
        const rows = read(line);
        for await (const row of rows) {
          trace.push(row);
        }
      } catch (error) {
        trace.push(error.name);
      }
      done = true;
    }
  }
  return trace;
}

export default run();
