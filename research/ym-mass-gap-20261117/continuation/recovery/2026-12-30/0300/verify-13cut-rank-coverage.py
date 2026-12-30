import pathlib,json,glob
from math import comb
p=pathlib.Path(__file__).parent
both=[]
for prime in [65521,32401]:
 f=next(p.glob(f'13cut-rank-{prime}-*.json'));r=json.loads(f.read_text());assert len(r)==32
 for n in range(16,32):
  q=n//8
  R=(q+1)**2*(n+1)-q*(q+1)*(q+2)//2
  J=(q+1)**2+q*(q+1)*(2*q+1)//3
  Dq=((q+1)**3+q+1)//2
  for i,(m2,m3,order)in enumerate([(33,9,6),(34,10,4)]):
   x=r[f'{n}-{i}'];assert x['q']==q and x['order']==order and x['ranks']==x['upper'] and len(x['ranks'])==order
   assert sum(x['ranks'])==x['total']==x['expected']==13*R-m2*J+m3*Dq
 both.append(r)
assert both[0]==both[1]
print('PASS exact two-prime canonical rank/coverage parity, 32 orbit-grade cells at each prime; 1680 labeled cases by symmetry, n16..31.')
