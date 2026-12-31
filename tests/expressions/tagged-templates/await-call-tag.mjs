let calls = 0;
async function render(load) {
  return (await load())`unit`;
}

async function loadTag() {
  calls++;
  return ([text]) => text.toUpperCase();
}

export default render(loadTag).then(value => [value, calls]);
