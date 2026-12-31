const label = "outer";
class Base {}

class Entry extends Base {
  read = () => label;

  constructor() {
    super();
    const label = "inner";
    this.current = label;
  }
}

const entry = new Entry();
export default [entry.read(), entry.current];
