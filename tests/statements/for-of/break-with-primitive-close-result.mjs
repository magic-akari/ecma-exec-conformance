let calls = 0;
const source = {
  [Symbol.iterator]() {
    return {
      next() {
        return { value: 6, done: false };
      },
      return() {
        calls++;
        return 0;
      }
    };
  }
};

let failure = null;
try {
  for (const value of source) break;
} catch (error) {
  failure = error.name;
}

export default [calls, failure];
