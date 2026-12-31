const key = "slot";

class Record {
  [key];
}

const record = new Record();
export default [Object.hasOwn(record, key), record[key] === undefined];
