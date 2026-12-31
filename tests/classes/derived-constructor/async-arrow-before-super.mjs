const events = [];

class Task extends Object {
  constructor() {
    let step = 1;
    const pending = (async () => {
      events.push(step);
      await 0;
      events.push(step);
    })();
    super();
    step = 2;
    this.pending = pending;
  }
}

export default new Task().pending.then(() => events);
