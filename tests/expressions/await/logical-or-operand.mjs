async function read() {
  const pending = Promise.resolve(0);
  const value = await (pending || 7);
  return [value];
}

export default read();
