function Make() {
  return value => value + 1;
}

export default [(new Make)?.(6)];
