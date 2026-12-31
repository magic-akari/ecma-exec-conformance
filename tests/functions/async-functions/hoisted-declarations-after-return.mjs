function create() {
  return run;

  async function run() {
    await read();
    return true;

    async function read() {}
  }
}

export default create()();
