const log = [];
const target = new Proxy({}, {
  has(object, key) {
    log.push(key);
    return true;
  },
});
for ((true, "item" in target);;) {
  log.push("body");
  break;
}
export default [log];
