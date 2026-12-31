const log = [];

switch (-3) {
  case -3n:
    log.push("bigint");
    break;
  case -3:
    log.push("number");
    break;
}

export default log;
