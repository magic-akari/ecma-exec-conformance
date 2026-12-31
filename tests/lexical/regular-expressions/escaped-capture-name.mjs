const pair = /^(?<\uD801\uDC00>.)\k<𐐀>$/u;
export default [pair.test("tt"), pair.test("tu")];
