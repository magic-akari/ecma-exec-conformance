const row = { count: 3, previous: 0 };
const result = { count: 1, ...row, previous: row.count++ };

export default [result.count, result.previous, row.count];
