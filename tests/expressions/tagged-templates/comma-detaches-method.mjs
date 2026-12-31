const view = {
  render(parts, value) {
    return [this === undefined, value];
  }
};

export default (0, view.render)`value=${4}`;
