function read(undefined) {
  function tag(parts) {
    return [parts[0] === void 0, parts.raw[0]];
  }
  return tag`\xZZ`;
}

export default read(7);
