const marker = /^[\uFFFB-�]$/u;
export default [marker.test(String.fromCodePoint(65533)), marker.test("a")];
