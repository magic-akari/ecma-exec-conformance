const log = [];

function parent() {
  log.push("base");
  return class {};
}

function key() {
  log.push("key");
  return "field";
}

class Derived extends parent() {
  static [key()] = log.push("init");
}

export default log;
