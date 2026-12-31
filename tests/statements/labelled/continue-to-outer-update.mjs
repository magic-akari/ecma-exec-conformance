const log = [];

(function () {
  var result;
  outer: for (var i = 0; i < 2; log.push(result), i++) {
    for (var j = 0; j < 2; j++) {
      if (j == 1) continue outer;
    }
    result = 4;
  }
})();

export default log;
