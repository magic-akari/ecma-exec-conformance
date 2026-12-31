async function render(tag) {
  return [(await tag)`value: ${3}`];
}

export default render(Promise.resolve(([label], n) => label + n));
