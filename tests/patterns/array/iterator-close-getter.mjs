const events = [];
const stream = {
  [Symbol.iterator]() {
    return this;
  },
  next() {
    return { value: 7 };
  },
  get return() {
    events.push("lookup");
    return function () {
      events.push(this === stream);
      return {};
    };
  },
};

const [first] = stream;
export default [first, events];
