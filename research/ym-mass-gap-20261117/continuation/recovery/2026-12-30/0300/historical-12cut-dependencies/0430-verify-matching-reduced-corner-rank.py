"""Exact reduced b=d=u=e0 compatibility for finite unresolved corner.
Full rank mod prime implies true char-0 vanishing in this leading sector.
"""
import itertools,collections,math,sys,time
from functools import lru_cache
def count(a,b,c,d,hi=None):
 if min(a,b,c,d)<0 or (a+b-c-d)%2:return 0
 l=max(abs(a-b),abs(c-d));h=min(a+b,c+d)
 if hi is not None:h=min(h,hi)
 if (l-a-b)%2:l+=1
 return max(0,(h-l)//2+1)
def cases(q):
 r=q+1;s=2*q+1
 for delta in range(8):
  n=8*q+delta;E=n-3*r;L=n-4*r
  if n<7*q+6:continue
  for t in range(s+1):
   js=[]
   for j in range(q+1):
    W=3*j+6*r-n;P=2*j+r;h=L-2*j;U=2*(s-t)-h
    if count(W,W,L,U)>count(P,L,P,U,E-2*j-2):js.append(j)
   if js:yield n,t,max(js)
def basis(ds):
 D=sum(ds)//2
 for a in itertools.product(*(range(x+1) for x in ds[:-1])):
  k=D-sum(a)
  if not 0<=k<=ds[-1]:continue
  top=(*a,k)
  l=[i for i,n in enumerate(top) for _ in range(n)]
  r=[i for i,n in enumerate(ds) for _ in range(n-top[i])]
  if all(x<y for x,y in zip(l,r)):yield collections.Counter(zip(l,r))
@lru_cache(None)
def fall(n,k):
 return math.prod(range(n-k+1,n+1)) if n>=k>=0 else 0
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

def column(n,q,p,bs):
 r=q+1;E=n-3*r;bs=bs.copy();bs[(0,1)]+=n-q
 # first ordinary small brackets, leave central huge factor until last
 terms={(0,0,0,0):1}
 for (x,y),m in sorted(bs.items(),key=lambda a:a[1]):
  if m==0:continue
  if y==4:
   new={}
   for a,v in terms.items():
    b=list(a);b[x]+=m;new[tuple(b)]=v*(-1)**m%p
   terms=new
   continue
  # central factor large, apply derivatives directly with binomial threshold
  if (x,y)==(0,1) and m>=n-q:
   out=collections.defaultdict(int)
   for (X,Y,Z,A),v in terms.items():
    # X+=h ; Y+=m-h
    # y_0^{2r} derivative only, y lower exponent unchanged
    for h in range(max(0,2*r-n+Y+m),min(m,n-2*r-X)+1):
     xx=X+h;yy=Y+m-h
     c=fall(n-yy,2*r)*math.comb(m,h)*(-1)**h
     if not c:continue
     # mixed (A0 X1 - A1 X0)^l; X0 derivative ordinary 2r
     for l in range(r+1):
      mult=c*fall(xx,l)*fall(n-xx,3*r-l)*fall(A,r-l)*fall(E-A,l)*math.comb(r,l)*(-1)**(r-l)
      if mult:
       k=(xx-l,yy,Z,A-r+l)
       out[k]=(out[k]+v*mult)%p
   return {k:v for k,v in out.items() if v}
  new=collections.defaultdict(int)
  for a,v in terms.items():
   for h in range(m+1):
    b=list(a);b[x]+=h;b[y]+=m-h
    new[tuple(b)]=(new[tuple(b)]+v*math.comb(m,h)*(-1)**h)%p
  terms={a:v for a,v in new.items() if v}
 raise Exception('central factor not last')

def run(n,t,p):
 q=n//8;r=q+1;E=n-3*r;s=2*q+1;D=2*(s-t)
 ds=(q,q,E,E,D);bs=list(basis(ds))
 dim=sum(2*min(j,s-t)+1 for j in range(q+1));assert len(bs)==dim
 cols=[column(n,q,p,b) for b in bs]
 ref=[{(z,y,x,a):v for (x,y,z,a),v in c.items()} for c in cols]
 ranks=[]
 for sign in (1,-1):
  sums=[]
  for c,d in zip(cols,ref):
   c=c.copy()
   for k,v in d.items():c[k]=(c.get(k,0)+sign*v)%p
   sums.append(c)
  ranks.append(mod_rank(sums,p))
 print('n',n,'q',q,'t',t,'p',p,'dim',dim,'ranks',ranks,'defect',2*dim-sum(ranks),'elapsed',round(time.monotonic()-begin,2),flush=True)
 assert ranks==[dim,dim]
begin=time.monotonic()
qseq=list(map(int,sys.argv[1:])) or list(range(4,11))
for q in qseq:
 for n,t,j in cases(q):run(n,t,1009)
