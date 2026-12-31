const register = ({ run }) => run;
const normalize = register({
  run: ({ data }) => ({
    value: "error" in data ? data : { rows: data.rows.map((row) => ({ id: row.id })) },
  }),
});
const result = normalize({ data: { rows: [{ id: 3 }] } });
const failure = normalize({ data: { error: 2 } });
export default [result.value.rows[0].id, failure.value.error];
