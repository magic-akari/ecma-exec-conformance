const { [((key) => key.toUpperCase())("a")]: value, key } = { A: 3, key: 2 };
export default [value, key];
