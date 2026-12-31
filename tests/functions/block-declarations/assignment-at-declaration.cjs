const events = [];
const read = () => typeof start;

{
  events.push(read(), typeof start);
  function start() {}
}

events.push(read());
module.exports = events;
