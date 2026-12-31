const log = [];
try {
  ({} = null);
  log.push("assigned");
} catch (error) {
  log.push(error.name);
}

export default log;
