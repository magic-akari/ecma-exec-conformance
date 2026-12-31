const reads = [];
for (const value of [1, 2]) {
  const { ...rest } = {};
  reads.push(() => value);
}

export default reads.map(read => read());
