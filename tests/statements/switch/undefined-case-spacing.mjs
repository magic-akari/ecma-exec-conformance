function classify(value) {
  switch (value) {
    case undefined:
      return "missing";
    default:
      return "present";
  }
}

export default [classify(), classify(0)];
