class Reader {
  async load() {
    let value = false;
    [value] = await Promise.all([this.value()]);
    return value;
  }

  async value() {
    return true;
  }
}

export default new Reader().load();
