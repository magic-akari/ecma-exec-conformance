function replace(value) {
  "use strict";
  arguments[0] = 9;
  return [value, arguments[0]];
}

module.exports = replace(2);
