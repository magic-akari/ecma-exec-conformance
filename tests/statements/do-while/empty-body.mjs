const log = [];
const next = "next";
const check = "check";
const busy = "busy";
const queue = {
  buffer: [1, 2],
  next() {
    return this.buffer.shift();
  },
  check(value) {
    log.push(value);
    return this.buffer.length > 0;
  },
  emit(name) {
    log.push(name);
  },
  run(skip) {
    do;while(this[check](this[next]()));!skip&&!this.buffer.length&&!this[busy]&&this.emit("done");
  },
};
queue.run(false);
export default [log];
