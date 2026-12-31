const log = [];

function read() {
  let value = 7;
  try {
    const value = 3;
    log.push(value);
  } finally {
    log.push(value);
  }
}

read();
export default log;
