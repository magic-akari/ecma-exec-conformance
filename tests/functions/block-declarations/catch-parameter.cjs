const events = [];
const read = () => typeof handler;

try {
  throw 7;
} catch (handler) {
  {
    events.push(read());
    function handler() {}
  }
  events.push(handler);
}

events.push(read());
module.exports = events;
