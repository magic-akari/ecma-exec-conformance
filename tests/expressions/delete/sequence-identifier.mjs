const log = [];
const source = {
  get first() {
    log.push("read");
    return 1;
  },
};
const value = 3;
const removed = delete (source.first, value);
export default [log, removed, value];
