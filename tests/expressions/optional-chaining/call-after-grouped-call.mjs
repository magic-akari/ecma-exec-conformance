function render(source) {
  try {
    return (source?.find()).show?.() ?? "empty";
  } catch (error) {
    return error.name;
  }
}
const item = {
  id: 7,
  show() {
    return this.id;
  },
};
export default [render(null), render({ find: () => ({}) }), render({ find: () => item })];
