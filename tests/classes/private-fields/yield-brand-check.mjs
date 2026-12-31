class Bag {
  #items;
  *contains(value) {
    yield #items in value;
  }
}

const bag = new Bag();
export default [...bag.contains(bag), ...bag.contains({})];
