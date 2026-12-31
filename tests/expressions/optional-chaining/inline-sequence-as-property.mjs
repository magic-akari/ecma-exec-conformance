const calls = [];
const run = () => (calls.push("begin"), calls.push("end"));
const record = { count: run?.() };

export default [record.count, calls];
