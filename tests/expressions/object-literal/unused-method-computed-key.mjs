const events = [];
const key = "ready";
const handlers = {
  [(events.push("key"), key)]() {
    events.push("called");
  },
};

export default events;
