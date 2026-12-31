function search(pattern, seen = "report".includes(pattern)) {
  return true;
}

const log = [];
try {
  log.push(search(/p/));
} catch (error) {
  log.push(error.name);
}
export default log;
