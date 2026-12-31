class Counter {
  #get() {
    return this.data ??= { count: 0 };
  }

  increment() {
    this.#get().count++;
    return this.data.count;
  }
}

export default new Counter().increment();
