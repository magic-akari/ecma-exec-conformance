const scale = value => value * 2;

function read(apply = scale) {
  const scale = apply(4);
  return scale;
}

export default [read()];
