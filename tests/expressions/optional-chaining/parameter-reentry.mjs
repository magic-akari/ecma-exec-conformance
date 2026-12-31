const log = [];

function run(receiver, value = receiver()?.read?.()) {
  log.push(value);
}

const item = {
  id: 1,
  get read() {
    run(() => ({ id: 2, read() { return this.id; } }));
    return function () { return this.id; };
  }
};

run(() => item);
export default log;
