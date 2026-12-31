const log = [];
function set(root) {
  try {
    (root?.child)[(log.push("key"), "x")] = log.push("value");
  } catch (error) {
    log.push(error.name);
  }
}
const child = {};
set(null);
set({ child });
export default [log, child.x];
