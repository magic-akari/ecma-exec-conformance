class List {
  static join(parts) {
    return parts.join("-");
  }

  static format = (...parts) => this.join(parts);
}

export default List.format("a", "b");
