const hits = [];

function scan(text, pattern) {
  let match;
  while (match = pattern.exec(text)) {
    hits.push(match.index);
    if (hits.length === 3) break;
  }
}

scan("kook", /k/g);
export default hits;
