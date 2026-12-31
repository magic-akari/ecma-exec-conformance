class Task {
  #callback;

  run() {
    return this.#callback?.();
  }
}

export default new Task().run();
