class Base {}

class Item extends Base {
  active = false;
  read = async () => {
    return (() => this === item)();
  };
}

const item = new Item();
const read = item.read;
export default read();
