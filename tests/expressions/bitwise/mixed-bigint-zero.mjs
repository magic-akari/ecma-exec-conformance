function mask(value) {
  try {
    return value & 0;
  } catch (error) {
    return error.name;
  }
}

export default [mask(7), mask(7n)];
