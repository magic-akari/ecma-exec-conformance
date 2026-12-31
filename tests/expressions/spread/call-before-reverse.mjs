function collect(...items) {
  return items;
}

const queue = [2, 5];
export default collect(...queue, queue.reverse()[0]);
