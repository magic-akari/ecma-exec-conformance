class Base {}

var Task = class extends Base {
  static {
    this.limit = 5;
  }

  constructor() {
    super();
    (async () => {
      this.owner = this;
    })();
  }
};

const task = new Task();
export default [Task.limit, task.owner === task];
