const log = [];
function* items() {
  try {
    log.push("open");
    yield 3;
    log.push("resume");
  } finally {
    log.push("close");
  }
}

[,] = items();
export default log;
