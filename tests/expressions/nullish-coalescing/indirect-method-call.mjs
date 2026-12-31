const record = {
  read() {
    return this === record;
  },
};

export default [(null ?? record.read)()];
