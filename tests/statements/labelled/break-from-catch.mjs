function attempt(fail) {
  outer: {
    retry: {
      try {
        while (true) {
          if (fail) throw 0;
          break outer;
        }
      } catch {
        break retry;
      }
    }
    return "caught";
  }
  return "ok";
}

export default [attempt(false), attempt(true)];
