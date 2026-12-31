function choose() {
  return 1;
}

const events = [choose()];
{
  function choose() {
    return 2;
  }
  events.push(choose());
}

events.push(choose());
module.exports = events;
