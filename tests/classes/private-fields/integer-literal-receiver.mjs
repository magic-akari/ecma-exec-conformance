class Probe {
  #value = 1;

  read() {
    return (42).#value;
  }
}

const events = [];
try {
  new Probe().read();
} catch (error) {
  events.push(error.name);
}

export default [events];
