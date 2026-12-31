const view = {
  render() {
    return this === undefined;
  }
};

const render = view.render;
export default [render`text`];
