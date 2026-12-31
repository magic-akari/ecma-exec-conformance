const seen = [];
for (let index = 0; index < 3; index++) {
  (() => index++)();
  seen.push(index);
}

export default seen;
