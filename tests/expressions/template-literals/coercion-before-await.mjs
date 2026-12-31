let counter = 1;
const label = {
  toString() {
    return String(counter);
  }
};

async function render() {
  const text = `${label}/${await ++counter}`;
  return [text];
}

export default render();
