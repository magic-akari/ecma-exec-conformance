function* render() {
  return (yield "tag")`value`;
}

const it = render();
export default [it.next().value, it.next(([text]) => text.length).value];
