const events = [];

async function close() {
  try {
    await 1;
    return;
  } finally {
    events.push("closed");
  }
}

export default close().then(value => [value === undefined, events]);
