class Badge extends Object {
  label = "new";

  constructor() {
    const receiver = super();
    this.matched = receiver === this && receiver.label === "new";
  }
}

export default [new Badge().matched];
