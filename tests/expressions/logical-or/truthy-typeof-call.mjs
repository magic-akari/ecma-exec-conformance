const events = [];

function check(active) {
  events.push(!(active || typeof events.push("fallback")));
}

check(true);
check(false);
export default events;
