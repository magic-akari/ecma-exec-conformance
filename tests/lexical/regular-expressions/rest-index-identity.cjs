var read = ((...items) => () => items[0])(/k/);
module.exports = [read() === read()];
