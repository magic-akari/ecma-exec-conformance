const log = [];

function makeAssigner(
  assign = async (open, wait, target) => (
    [target.value = open()?.read(await wait())] = [], target.value
  )
) {
  return assign;
}

async function run() {
  const assign = makeAssigner();
  const item = { base: 2, read(n) { return this.base + n; } };
  const wait = async () => {
    log.push("wait");
    return 4;
  };
  log.push(await assign(() => item, wait, {}));
  const skipped = await assign(() => null, wait, {});
  log.push(skipped === undefined);
  return log;
}

export default run();
