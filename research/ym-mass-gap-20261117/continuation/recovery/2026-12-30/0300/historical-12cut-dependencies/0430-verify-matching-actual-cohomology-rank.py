"""Finite exact original cohomological maps via integer standard monomial basis.
No claim full matching homology. Rank over finite fields gives char-zero lower bound.
"""
import itertools,collections,math,sys,time
from fractions import Fraction
from functools import lru_cache

def basis(ds):
 D=sum(ds)//2
 for top in itertools.product(*(range(x+1) for x in ds)):
  if sum(top)!=D:continue
  l=[i for i,n in enumerate(top) for _ in range(n)]
  r=[i for i,n in enumerate(ds) for _ in range(n-top[i])]
  if all(x<y for x,y in zip(l,r)):yield collections.Counter(zip(l,r))

def cg_dim(ds):
 d={0:1}
 for a in ds:
  e=collections.defaultdict(int)
  for x,v in d.items():
   for y in range(abs(x-a),x+a+1,2):e[y]+=v
  d=e
 return d.get(0,0)

def mod_rank(columns,p):
 piv={}
 for v0 in columns:
  v={k:a%p for k,a in v0.items() if a%p}
  while v:
   k=min(v);a=v[k]
   if k not in piv:
    ai=pow(a,-1,p);piv[k]={j:b*ai%p for j,b in v.items()};break
   for j,b in piv[k].items():
    y=(v.get(j,0)-a*b)%p
    if y:v[j]=y
    elif j in v:del v[j]
 return len(piv)

@lru_cache(None)
def fall(n,k):
 return math.prod(range(n-k+1,n+1)) if n>=k>=0 else 0

def column(n,q,p,bs):
 r=q+1;E=n-3*r;bs=bs.copy();bs[(0,1)]+=n-q
 terms={(0,0,0,0):1}
 for (x,y),m in bs.items():
  if m==0:continue
  if x==4 and y==5: continue # [b,d]=1
  if y>=4:
   if y==4:
    new={}
    for a,v in terms.items():
     b=list(a);b[x]+=m;new[tuple(b)]=v*(-1)**m%p
    terms=new
   # y==5 contributes upper coordinate only
   continue
  # (x0*y1-x1*y0)^m, h enumerates x1 occurrences
  new=collections.defaultdict(int)
  for a,v in terms.items():
   for h in range(m+1):
    b=list(a);b[x]+=h;b[y]+=m-h
    new[tuple(b)]=(new[tuple(b)]+v*math.comb(m,h)*(-1)**h)%p
  terms={a:v for a,v in new.items() if v}
 out=collections.defaultdict(int)
 for (x,y,z,a),v in terms.items():
  c=fall(y,r)*fall(n-y,r)
  if not c:continue
  for l in range(r+1):
   kx=r+l;ax=r-l
   mult=c*fall(x,kx)*fall(n-x,3*r-kx)*fall(a,ax)*fall(E-a,r-ax)*math.comb(r,l)*(-1)**(r-l)
   if mult:
    key=(x-kx,y-r,z,a-ax)
    out[key]=(out[key]+v*mult)%p
 return {k:v for k,v in out.items() if v}

def run(n,p):
 q=n//8;r=q+1;E=n-3*r;s=2*q+1;ds=(q,q,E,E,s,s)
 bs=list(basis(ds));assert len(bs)==cg_dim(ds)==sum((2*j+1)*(2*q+2)-j*(j+1) for j in range(q+1))
 cols=[column(n,q,p,b) for b in bs]
 ref=[{(z,y,x,a):v for (x,y,z,a),v in c.items()} for c in cols]
 # exact reflection eigenspace rank; sign of reflection interchanging bracket orientation immaterial for union.
 rank0=mod_rank(cols,p);assert rank0==len(bs)
 ranks=[]
 for sgn in (1,-1):
  sums=[]
  for c,d in zip(cols,ref):
   c=c.copy()
   for k,v in d.items():c[k]=(c.get(k,0)+sgn*v)%p
   sums.append(c)
  ranks.append(mod_rank(sums,p))
 print('n',n,'q',q,'prime',p,'dim',len(bs),'ranks +/-',ranks,'defect',2*len(bs)-sum(ranks),'seconds',round(time.monotonic()-begin,2),flush=True)

begin=time.monotonic()
for n in map(int,sys.argv[1:] or [20,21,22,23,27,28,29,30,31]):
 assert n>=7*(n//8)+6
 for p in (1009,10007):run(n,p)
