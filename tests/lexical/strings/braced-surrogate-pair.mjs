const value = "\u{D83D}\u{DE80}";
export default [value.length, value.codePointAt(0), [...value].length];
