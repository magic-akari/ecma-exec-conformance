const log = [];

function parent() {
  log.push("base");
  return class {};
}

function key(name) {
  log.push(name);
  return name;
}

class Derived extends parent() {
  [key("field")] = 1;
  static [key("static")] = log.push("init");
}

export default log;
