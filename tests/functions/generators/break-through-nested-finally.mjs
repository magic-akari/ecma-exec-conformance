function* steps() {
  for (let i = 0; i < 2; i++) {
    try {
      try {
        break;
      } finally {
        yield "release";
      }
    } finally {
      yield "close";
    }
  }
  yield "done";
}

export default [...steps()];
