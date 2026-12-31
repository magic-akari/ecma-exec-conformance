class Entry {
  get;
  read() {
    return 8;
  }
}
const entry = new Entry();
export default [Object.hasOwn(entry, "get"), typeof entry.read];
