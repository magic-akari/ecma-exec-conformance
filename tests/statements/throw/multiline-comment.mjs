const log = [];
try {
  throw (
    /* Reject a
       missing value. */ new RangeError()
  );
} catch (error) {
  log.push(error.name);
}
export default [log];
