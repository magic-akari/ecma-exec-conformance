const values = [];

function record() {
  let entry;
  (target => {
    target.ready = true;
    values.push(target.ready);
  })(entry ||= {});
}

record();
export default values;
