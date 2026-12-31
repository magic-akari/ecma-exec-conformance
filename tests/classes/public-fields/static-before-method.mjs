class Entry {
  static;
  read() {
    return 8;
  }
}
export default [typeof new Entry().read, typeof Entry.read];
