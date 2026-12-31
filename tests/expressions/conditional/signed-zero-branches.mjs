const values = [];

function record(negative) {
  values.push(negative ? -0 : 0);
}

record(true);
record(false);
export default values;
