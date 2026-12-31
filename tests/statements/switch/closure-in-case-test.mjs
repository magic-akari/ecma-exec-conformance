function read(kind) {
  var get;
  switch (kind) {
    case (get = () => message, 1):
      let message = "ready";
      return get();
  }
}

export default [read(1)];
