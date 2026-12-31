const api = {
  prefix: "id",
  tag(parts) {
    return this.prefix + parts[0];
  },
};
export default [(api?.tag)`s`];
