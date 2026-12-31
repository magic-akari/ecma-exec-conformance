const events = [];

scan: while (true) {
  (function () {
    scan: while (true) {
      events.push("inner");
      break scan;
    }
  })();
  events.push("outer");
  break scan;
}

export default events;
