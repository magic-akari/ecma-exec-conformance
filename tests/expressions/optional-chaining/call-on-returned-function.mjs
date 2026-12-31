function run(source) {
  return source?.make()();
}

const source = { make: () => () => 3 };
export default [run(undefined), run(source)];
