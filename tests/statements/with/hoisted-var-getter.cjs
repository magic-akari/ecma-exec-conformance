const events = [];
const scope = {
  get token() {
    events.push("read");
  }
};

with (scope) {
  var token;
  switch (token) {}
}

module.exports = events;
