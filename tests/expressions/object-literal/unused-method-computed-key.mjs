const names = { start: "start", finish: "finish" };
const events = [];
const handlers = {
  [names.start]() { events.push("start"); },
  [names.finish]() { events.push("finish"); },
};
const api = {
  read() {
    events.push("read");
    return events;
  },
};

export default api.read();
