function Record() {
  return { constructed: new.target === Record };
}

function lookup() {
  return { Record };
}

const entry = new (lookup()?.Record)();
export default [entry.constructed];
