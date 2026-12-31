const readers = [];
function collect() {
  for (var i = 0; i < 2; i++) {
    (() => {
      try {
        var saved = i;
      } catch (error) {}
      readers.push(() => saved);
    })();
  }
}

collect();
export default readers.map(read => read());
