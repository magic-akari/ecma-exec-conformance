const events = [];

for (let index = 0; index < 2; index++) {
  try {
    using resource = {
      [Symbol.dispose]() {
        events.push(index);
      }
    };
    if (index === 0) throw new Error();
  } catch (error) {
    events.push(error.name);
  }
}

export default events;
