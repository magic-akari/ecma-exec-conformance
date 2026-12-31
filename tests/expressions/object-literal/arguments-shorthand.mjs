function read(value) {
  const holder = { arguments };
  return holder.arguments[0];
}

export default [read(6)];
