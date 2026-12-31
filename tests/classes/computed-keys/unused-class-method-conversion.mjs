const events = [];
const key = {
  [Symbol.toPrimitive](hint) {
    events.push(hint);
    return "run";
  }
};

void class {
  [key]() {}
};

export default [events];
