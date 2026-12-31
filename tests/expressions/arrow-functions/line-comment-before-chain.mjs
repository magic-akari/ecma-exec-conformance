const ready = entries =>
  // Keep active rows.
  entries?.filter(entry => entry.active);

export default [ready([{ active: true }]).length];
