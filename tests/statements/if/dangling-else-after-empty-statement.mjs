function choose(outer, inner) {
  if (outer) if (inner); /* skip */
  else return 2;
  return 1;
}
export default [choose(false, true), choose(true, false), choose(true, true)];
