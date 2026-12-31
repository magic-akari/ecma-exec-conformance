class Cache {
  static fallback = 0;
  #entry;

  read() {
    this.#entry ??= Cache.fallback;
    return this.#entry;
  }
}

const cache = new Cache();
const first = cache.read();
Cache.fallback = 3;
export default [first, cache.read()];
