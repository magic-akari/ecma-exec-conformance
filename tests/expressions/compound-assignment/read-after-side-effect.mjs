let amount = 2;

function reset() {
  amount = 10;
  return 3;
}

function update() {
  const delta = reset();
  amount += delta;
}

update();
export default [amount];
