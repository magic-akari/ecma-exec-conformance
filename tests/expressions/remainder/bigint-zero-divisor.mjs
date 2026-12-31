const log = [];

try {
  log.push(7n % 0n);
} catch (error) {
  log.push(error.name);
}

export default log;
