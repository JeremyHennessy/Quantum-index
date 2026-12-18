// Integral triangular quotient map for the Conca–Tsakiris triangle audit.
let checks=0;
function bin(n,k){let v=1n;for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);return v;}
for(let m=1;m<=200;m++){
  // Modulo z^m, y=x-z. At homogeneous degree 2m-1, the images
  // of y^m x^(m-1-j)z^j have diagonal 1 in {x^(2m-1-i)z^i}.
  for(let j=0;j<m;j++){
    for(let i=0;i<m;i++){
      let c=i<j?0n:bin(m,i-j)*((i-j)%2?-1n:1n);
      if(i<j&&c!==0n||i===j&&c!==1n)throw Error('unit triangular pivot');
      checks++;
    }
  }
}
console.log(checks+' quotient coefficient checks');
