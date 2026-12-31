async function read(factory) {
  const out = {};
  [out.value = factory()?.pick(await Promise.resolve("ok"))] = [];
  return [out.value];
}

export default read(() => ({ pick(value) { return value; } }));
