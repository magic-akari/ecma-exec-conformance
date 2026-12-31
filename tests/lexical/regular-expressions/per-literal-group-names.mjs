const short = /(?<kind>\w+)-(?<code>\d+)/;
const full = /(?<kind>\w+)-(?<code>[a-z]+)-(?<part>\w+)/;
const text = "box-red-lid";
const values = [];
let match;

if ((match = short.exec(text))) {
  values.push(match.groups.kind, match.groups.code);
} else if ((match = full.exec(text))) {
  values.push(match.groups.kind, match.groups.code, match.groups.part);
}

export default values;
