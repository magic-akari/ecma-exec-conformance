let value;
const assign = input => ({ value } = input);
const item = { value: 7 };
export default [assign(item) === item, value];
