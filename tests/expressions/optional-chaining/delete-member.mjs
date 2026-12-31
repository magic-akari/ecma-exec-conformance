const row = { id: 4 };
delete row?.id;

export default ["id" in row];
