const trace = [];
function key(name) {
  trace.push(name);
  return name;
}
function fallback() {
  trace.push("default");
  return { id: 7 };
}

const { [key("item")]: { [key("id")]: id } = fallback(), ...rest } = { count: 1 };
export default [trace, id, rest.count];
