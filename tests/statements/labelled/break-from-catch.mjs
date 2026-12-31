function attempt(fail) {
  done: {
    try {
      for (;;) {
        if (fail) throw 0;
        return "ok";
      }
    } catch {
      break done;
    }
  }
  return "caught";
}

export default [attempt(false), attempt(true)];
