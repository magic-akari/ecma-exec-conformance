function ordinary(value) {
  value = 9;
  return [value, arguments[0]];
}

function strict(value) {
  "use strict";
  value = 9;
  return [value, arguments[0]];
}

module.exports = [ordinary(2), strict(2)];
