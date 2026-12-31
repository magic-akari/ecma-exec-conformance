const events = [];

class Base {
  record(value) {
    events.push(value);
  }
}

class Item extends Base {
  async run() {
    const pending = Promise.resolve().then(() => {
      super.record("later");
    });
    super.record("now");
    return pending;
  }
}

export default new Item().run().then(() => events);
