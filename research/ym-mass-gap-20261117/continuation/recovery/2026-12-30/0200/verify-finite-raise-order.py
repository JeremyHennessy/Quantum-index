from collections import Counter
from itertools import product
from math import comb
Z=(0,0,0,0,0);A=(1,0,0,0,0);B=(0,1,0,0,0);C=(0,0,1,0,0);H=(0,0,0,1,0);O=(0,0,0,0,1)
def add(*v):return tuple(map(sum,zip(*v)))
def scale(v,k):return tuple(k*i for i in v)
def neg(v):return scale(v,-1)
def half(v):
 assert all(i%2==0 for i in v);return tuple(i//2 for i in v)
E=[(0,2),(0,3),(0,4),(0,5),(1,2),(1,3),(1,4),(1,5),(2,3),(2,4),(0,1)]
def matchings(edges,chosen=(),used=frozenset()):
 if not edges:yield chosen;return
 x,*rest=edges
 yield from matchings(rest,chosen,used)
 if not used.intersection(x):yield from matchings(rest,chosen+(x,),used.union(x))
MS=list(matchings(E));assert len(MS)==38
def times(a,b):
 out=Counter()
 for x,u in a.items():
  for y,v in b.items():out[add(x,y)]+=u*v
 return {k:v for k,v in out.items() if v}
def affine(v):
 return {tuple(int(i==j) for i in range(4)) if j<4 else (0,0,0,0):c for j,c in enumerate(v) if c}
def pp(coeffs):
 ans=Counter()
 for v,c in coeffs.items():
  if not c:continue
  if all(i>=0 for i in v) or v==(0,1,0,0,-1):pass
  elif all(i<=0 for i in v) or v==(0,-1,0,0,1):continue
  else:raise ValueError((v,c))
  f=affine(v);cube=times(times(f,f),f)
  for k,w in f.items():ans[k]+=c*w
  for k,w in cube.items():ans[k]-=c*w
 return {k:v for k,v in ans.items() if v}
def grouped(q,d,e,keep_all=True):
 n=add(scale(q,8),H);R=[n,n,add(n,scale(d,2)),n,n,add(n,scale(e,2))]
 co=Counter()
 for matching in MS if keep_all else [()]:
  rr=R.copy()
  for i,j in matching:
   m=add(half(add(R[i],R[j])),neg(q));rr[i]=add(rr[i],neg(m));rr[j]=add(rr[j],neg(m))
  v=[add(t,O) for t in rr];half_total=half(add(*v))
  for mask in range(64):
   jj=[v[i] for i in range(6) if mask>>i&1]
   theta=add(half_total,*map(neg,jj))
   co[theta]+=(-1)**(len(matching)+mask.bit_count())
 return co
def build(q,d,e):return pp(grouped(q,d,e)),pp(grouped(q,d,e,False))
cases=[
 (add(scale(A,2),B,C,O),add(A,B),A),
 (add(scale(A,2),B,C,scale(O,2)),add(A,B,C,O),add(A,B,O)),
 (add(scale(A,2),B,C,scale(O,2)),A,add(A,B,O)),
 (add(scale(A,2),B,C,O),add(A,B),add(A,B,C,O))
]
expected=[[(124,288,1347840,275755104),(125,576,60228144,892506240),(123,288,29883600,427621512),(124,288,1955520,322857360)],[(124,144,497664,138508704),(125,288,28882224,455448624),(123,144,16561584,233976216),(124,144,957888,171029808)]]
for axis in range(2):
 for j,(q,d,e) in enumerate(cases):
  if axis:d,e=e,d
  K,D=build(q,d,e);K1,D1=build(q,add(d,O) if axis==0 else d,add(e,O) if axis==1 else e)
  cross=Counter(times(K1,D))
  for x,v in times(K,D1).items():cross[x]-=v
  cross={x:v for x,v in cross.items() if v}
  assert min(cross.values())>0 and max(map(sum,cross))<=5
  got=(len(cross),min(cross.values()),cross[(0,0,0,0)],max(cross.values()))
  assert got==expected[axis][j],(axis,j,got,expected[axis][j])
  print('axis',axis,'regime',j+1,'exact scaled integer certificate',got)
# exact assignment difference polynomial on e<d<=q.
q=add(A,B,C,O); d=add(A,B,O); e=A
raw=grouped(q,d,e);raw.subtract(grouped(q,e,d));forms={v:c for v,c in raw.items() if c}
assert len(forms)==72 and all(all(i>=0 for i in v) or all(i<=0 for i in v) for v in forms)
difference=pp(forms)
def addpoly(*p):
 out=Counter()
 for a in p:
  for k,v in a.items():out[k]+=v
 return {k:v for k,v in out.items() if v}
def scaleP(p,k):return {x:v*k for x,v in p.items() if v*k}
Q,dd,ee,h=map(affine,(q,d,e,H));o=affine(O);de=addpoly(dd,ee)
inside=addpoly(times(Q,Q),scaleP(times(Q,de),13),scaleP(times(dd,dd),-1),scaleP(times(ee,ee),-1),scaleP(times(h,de),2),scaleP(Q,2),scaleP(de,-1),scaleP(o,2))
assert difference==scaleP(times(addpoly(dd,scaleP(ee,-1)),inside),12)
print('PASS exact finite 8-regime positivity and 72-form assignment difference; 38 matchings')
