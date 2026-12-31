const trace = [];
function key() {
  trace.push("key");
  return "id";
}
function fallback() {
  trace.push("default");
  return { id: 7 };
}

const { item: { [key()]: id } = fallback(), ...rest } = { count: 1 };
export default [trace, id, rest.count];
