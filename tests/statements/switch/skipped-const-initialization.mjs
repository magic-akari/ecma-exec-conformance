function read(key) {
  switch (key) {
    case 0:
      const value = 7;
    case 1:
      return value;
  }
}

const events = [read(0)];
try {
  events.push(read(1));
} catch (error) {
  events.push(error.name);
}

export default events;
