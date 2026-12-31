const log = [];
const source = { entry: { size: 3, id: 4 } };
const state = { total: 1 };
const scale = n => n * 2;
const record = (obj, id, offset) => log.push(obj.total, id + offset);
switch (source.entry.id) {
  case 4:
    var current = source.entry;
    (state.total += scale(current.size)), record(state, current.id, 0);
}
export default [state.total, log];
