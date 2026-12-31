const rate = 1;
let total;
{
  const charge = amount => amount * rate;
  const rate = 3;
  total = charge(4);
}

export default [total];
