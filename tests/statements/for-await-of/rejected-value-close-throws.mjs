const trace = [];
const failure = new Error();
const source = {
  [Symbol.iterator]() {
    return {
      next() {
        trace.push("next");
        return { value: Promise.reject(failure), done: false };
      },
      return() {
        trace.push("close");
        throw new RangeError();
      }
    };
  }
};

async function run() {
  try {
    for await (const item of source) trace.push(item);
  } catch (error) {
    trace.push(error === failure);
  }
  return trace;
}

export default run();
