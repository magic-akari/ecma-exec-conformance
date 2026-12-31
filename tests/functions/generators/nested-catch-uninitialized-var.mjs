function* values() {
  try {
    throw 3;
  } catch (value) {
    try {
      throw 4;
    } catch (value) {
      var value;
      yield value;
    }
    yield value;
  }
  yield value === undefined;
}

export default [...values()];
