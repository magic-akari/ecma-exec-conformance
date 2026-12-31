let writes = 0;
const value = ({}.valueOf ||= ++writes);

export default [typeof value, writes];
