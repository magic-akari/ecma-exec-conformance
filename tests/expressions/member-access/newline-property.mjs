function read() {
  const codes = { clear: 0, "line\nbreak": 17 };
  return [codes.clear, codes["line\nbreak"]];
}

export default read();
