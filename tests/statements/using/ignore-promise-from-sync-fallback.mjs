export default (async () => {
  const trace = [];
  const pending = new Promise(resolve => {
    Promise.resolve().then(() => {}).then(() => {
      trace.push("promise");
      resolve();
    });
  });

  {
    await using outer = {
      async [Symbol.asyncDispose]() {
        trace.push("outer");
      }
    };
    await using inner = {
      [Symbol.dispose]() {
        trace.push("inner");
        return pending;
      }
    };
  }

  trace.push("after");
  await pending;
  return trace;
})();
