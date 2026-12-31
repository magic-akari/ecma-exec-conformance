class Item {
  value = 3;

  async add() {
    try {
      return await (async x => x + this.value)(2);
    } catch (error) {
      throw error;
    }
  }
}

export default new Item().add();
