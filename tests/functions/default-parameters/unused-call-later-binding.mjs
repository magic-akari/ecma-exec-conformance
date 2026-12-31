const events = [];
try {
  ((first = typeof next, next = 1) => {})();
} catch (error) {
  events.push(error.name);
}

export default [events];
