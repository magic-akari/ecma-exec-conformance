const events = [];
const hooks = {};
hooks.start = () => { events.push("called"); }
(() => events.push("next"))();

export default events;
