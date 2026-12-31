let count = 0;
done: {
  try {
    while (count < 2) count++;
    break done;
  } catch {}
}

export default [count];
