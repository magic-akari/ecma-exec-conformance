const log = [];

function drain(...items) {
  for (let i = 0; i < 2; i++) {
    log.push(items.shift());
  }
}

drain(7, 8);
export default log;
