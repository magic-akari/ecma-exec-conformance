function makeTag() {
  return ([label]) => class {
    constructor() {
      this.label = label;
    }
  };
}

const item = new (makeTag()`blue`)();
export default [item.label];
