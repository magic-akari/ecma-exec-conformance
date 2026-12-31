const readers = [];
for (var i = 0; i < 2; i++) {
  (function () {
    try {
      var saved = i;
    } catch {}
    readers.push(() => saved);
  })();
}

export default readers.map(read => read());
