function Make() {
  return () => 6;
}

export default [typeof (new Make)()];
