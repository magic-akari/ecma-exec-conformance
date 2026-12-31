function choose(add) {
  return add ? n => ({ value }) => n + value : () => () => 0;
}
export default [choose(true)(2)({ value: 3 }), choose(false)()()];
