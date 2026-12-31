const events = [];
const kind = typeof class {
  static stamp = events.push("init");
};

export default [kind, events];
