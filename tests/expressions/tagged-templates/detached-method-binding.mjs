function render(parts, value) {
  return [this === undefined, value];
}

const view = { render };

function show(value) {
  const tag = view.render;
  return tag`value=${value}`;
}

export default [show(4)];
