const item = { value: 7 };
let calls = 0;
function read() {
  calls++;
  return item;
}

let value;
const assign = () => ({ value } = read());
export default [assign() === item, value, calls];
