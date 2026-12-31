function read(root) {
  try {
    return ((root?.child)).value;
  } catch (error) {
    return error.name;
  }
}
export default [read(null), read({ child: { value: 4 } })];
