const log = [];
var enabled = 1;
var entries = { ready: true };

for (var key in entries) {
  if (enabled) {
    record();
    continue;
    function record() {
      log.push("record");
    }
  }
}

module.exports = log;
