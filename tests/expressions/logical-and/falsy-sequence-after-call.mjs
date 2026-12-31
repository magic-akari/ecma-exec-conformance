const view = {};

function apply(options, value) {
  var format = options[0];
  if (format && ((view.text = format(value) || "empty"), !1)) var unused;
}

apply([], 1);
apply([value => value + 1], 2);
export default [view.text];
