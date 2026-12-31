const log = [];
function read() {
  return (
    /* Keep the first
       available value. */ log.push("read")
  );
}
const value = read();
export default [value, log];
