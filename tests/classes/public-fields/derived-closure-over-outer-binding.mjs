let label = ["outer"];
class Base {}

class Entry extends Base {
  read = () => label[0];

  constructor() {
    super();
    const label = ["inner"];
    this.current = label[0];
  }
}

const entry = new Entry();
export default [entry.read(), entry.current];
