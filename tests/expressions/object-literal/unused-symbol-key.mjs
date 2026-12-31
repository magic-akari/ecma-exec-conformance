const key = Symbol("flag");
const events = [];

if ({ [key]: events.push("value") }) {
  events.push("taken");
}

export default events;
