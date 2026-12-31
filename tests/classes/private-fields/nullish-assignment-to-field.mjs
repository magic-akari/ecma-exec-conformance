class Cache {
  #entry;

  read(value) {
    this.#entry ??= value;
    return this.#entry;
  }
}

const cache = new Cache();
export default [cache.read(0), cache.read(3)];
