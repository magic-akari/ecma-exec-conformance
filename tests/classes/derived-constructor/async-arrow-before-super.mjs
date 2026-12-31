class Task extends Object {
  constructor() {
    const pending = (async () => await 7)();
    super();
    this.pending = pending;
  }
}

export default new Task().pending.then(value => [value]);
