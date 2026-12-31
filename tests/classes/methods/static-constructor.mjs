class Ticket {
  constructor() {
    this.value = 1;
  }
  static constructor() {
    return 2;
  }
}

export default [new Ticket().value, Ticket.constructor()];
