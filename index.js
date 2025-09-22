// index.js
const express = require('express');
const app = express();

const isNatural = s => typeof s === 'string' && /^[1-9]\d*$/.test(s);
const toBig = s => BigInt(s);

function gcd(a,b){
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while(b){
    let r = a % b;
    a = b;
    b = r;
  }
  return a;
}
function lcm(a,b){
  if(a === 0n || b === 0n) return 0n;
  return (a / gcd(a,b)) * b;
}

app.get('/lcm/:email', (req,res)=>{
  res.type('text/plain; charset=utf-8');
  const { x, y } = req.query;
  if(!isNatural(x) || !isNatural(y)){
    res.send('NaN');
    return;
  }
  try{
    const A = toBig(x), B = toBig(y);
    res.send(lcm(A,B).toString());
  }catch(e){
    res.send('NaN');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Listening on',PORT));
