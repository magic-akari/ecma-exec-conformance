class Limits {
  static size = 9;
  static fromField = () => this.size;
  static {
    this.fromBlock = () => this.size;
  }
}

export default [Limits.fromField(), Limits.fromBlock()];
