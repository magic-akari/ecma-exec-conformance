const log = [];
function* values() {
  yield 1;
  log.push("next");
  yield 2;
}

const first = ([value,,]) => value;
log.push(first(values()));
export default log;
