function registry() {
  return ([key]) => function () {
    return { key, constructed: new.target !== undefined };
  };
}

const entry = new (registry()`draft`)();

export default [entry.key, entry.constructed];
