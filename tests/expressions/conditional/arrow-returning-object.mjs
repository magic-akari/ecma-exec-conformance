function make(enabled) {
  const key = "value";
  return enabled ? n => ({ [key]: n }) : n => ({ value: -n });
}
export default [make(true)(3).value, make(false)(3).value];
