async function read() {
  try {
    await 1;
  } catch {
    return "caught";
  }
  throw new RangeError();
}

export default read().then(
  value => [value],
  error => [error instanceof RangeError]
);
