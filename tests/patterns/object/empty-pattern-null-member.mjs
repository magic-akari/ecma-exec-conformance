let failure = null;
try {
  const { item: {} } = { item: null };
} catch (error) {
  failure = error.name;
}

export default [failure];
