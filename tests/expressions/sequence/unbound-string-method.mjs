const events = [];
try {
  events.push((0, "text".charCodeAt)(1));
} catch (error) {
  events.push(error.name);
}

export default events;
