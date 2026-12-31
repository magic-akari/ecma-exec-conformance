function mask(bits) {
  const signed = 1 << bits
  const unsigned = signed >>> 0
  return [signed, unsigned]
}
export default mask(31);
