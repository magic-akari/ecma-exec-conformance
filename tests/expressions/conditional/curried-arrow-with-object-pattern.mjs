function choose(callback) {
  const handler = callback
    ? offset =>
        ({ id, index }) => {
          callback({ id, index: offset + index });
        }
    : undefined;
  return handler;
}
const log = [];
const handle = choose(({ id, index }) => log.push(id, index));
handle(2)({ id: 4, index: 3 });
export default [log, typeof choose(null)];
