const events = [];
const source = {
  [Symbol.iterator]() {
    return {
      next() {
        events.push("next");
        return { value: 3, done: false };
      },
      throw(error) {
        events.push(error instanceof RangeError);
        return { value: 8, done: true };
      },
      return() {
        events.push("close");
        return { value: 0, done: true };
      }
    };
  }
};

async function* relay() {
  const result = yield* source;
  events.push(result);
}

async function run() {
  const iter = relay();
  await iter.next();
  await iter.throw(new RangeError());
  return events;
}

export default run();
