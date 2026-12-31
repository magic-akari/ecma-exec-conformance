const make = data => ({
  rule: "x" in data ? data.x : { apply: (value) => value + 1 },
});
export default [make({}).rule.apply(3), make({ x: 2 }).rule];
