function label(active) {
  let part = active ? "on" : "off";
  return `(${`${part}`} - ${`\\*${part}`})`;
}

export default [label(true), label(false)];
