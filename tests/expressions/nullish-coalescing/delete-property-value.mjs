const record = { id: 3 };
const result = delete (null ?? record.id);

export default [result, "id" in record];
