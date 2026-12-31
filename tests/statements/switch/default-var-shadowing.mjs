const marker = "outer";

function inspect() {
  const before = typeof marker;
  switch (1) {
    default:
      var marker;
  }
  return before;
}

export default [inspect()];
