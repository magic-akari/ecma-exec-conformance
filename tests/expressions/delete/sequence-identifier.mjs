const log = [];
const value = 3;
const removed = delete (log.push("first"), value);
export default [log, removed, value];
