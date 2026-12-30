"""Exact finite modular rank via roots-of-unity projection and integer-exact block GEMM."""
import itertools,math,json,os,sys
from collections import Counter
from pathlib import Path
import numpy as np
P=list(itertools.permutations(range(6)));ID=tuple(range(6));E=list(itertools.combinations(range(6),2))
def compose(p,q):return tuple(p[q[i]] for i in range(6))
def powers(p):
 out=[ID];q=p
 while q!=ID:out.append(q);q=compose(p,q)
 return out
def sortededge(e):return tuple(sorted(e))
def matchings(S,j):
 return [M for M in itertools.combinations(sorted(S),j) if len(set(sum(M,())))==2*j]
def trace_matching(n,m,M,g):
 target=[sortededge((g[i],g[j])) for i,j in M]
 if set(target)!=set(M):return 0
 sign=(-1)**(sum(target[i]>target[j] for i in range(len(M)) for j in range(i+1,len(M)))+m*sum(g[i]>g[j] for i,j in M))
 d=[n]*6
 for i,j in M:d[i]-=m;d[j]-=m
 dist=Counter({0:1});seen=set()
 for i in range(6):
  if i in seen:continue
  cyc=[i];seen.add(i);j=g[i]
  while j!=i:cyc.append(j);seen.add(j);j=g[j]
  assert all(d[j]==d[i] for j in cyc)
  out=Counter()
  for w,v in dist.items():
   for k in range(-d[i],d[i]+1,2):out[w+len(cyc)*k]+=v
  dist=out
 return sign*(dist[0]-dist[2])
def basis(d):
 out=[]
 def go(i,stack,edges):
  if i==6:
   if not stack:out.append(tuple(sorted(Counter(edges).items())))
   return
  for c in range(min(len(stack),d[i])+1):
   used=stack[-c:] if c else []
   new=(stack[:-c] if c else stack)+[i]*(d[i]-c)
   if len(new)<=sum(d[i+1:]):go(i+1,new,edges+[(j,i) for j in used])
 go(0,[],[])
 return out
def root(p,l):
 if l==1:return 1
 for a in range(2,p):
  z=pow(a,(p-1)//l,p)
  if all(pow(z,d,p)!=1 for d in range(1,l)):return z
 raise ValueError
def fast_rank(A,p,stop,B=64):
 # all arithmetic on integer values; FP64 BLAS used with exact integer products and sums <2^53.
 assert 2*B*(p-1)**2 <2**53
 A=np.asarray(A,dtype=np.float64)
 r=0;c0=0
 while c0<A.shape[1] and r<A.shape[0]:
  c1=min(c0+B,A.shape[1]);width=c1-c0
  T=A[r:,c0:c1].copy();L=np.zeros((len(T),width),np.float64);inv=[];order=np.arange(len(T));j0=0
  for j in range(width):
   nz=np.flatnonzero(T[j0:,j])
   if not len(nz):continue
   q=j0+int(nz[0])
   T[[j0,q]]=T[[q,j0]];L[[j0,q]]=L[[q,j0]];order[[j0,q]]=order[[q,j0]]
   a=pow(int(T[j0,j]),-1,p);inv.append(a)
   T[j0,j:]=np.remainder(T[j0,j:]*a,p)
   L[j0+1:,j0]=T[j0+1:,j]
   T[j0+1:,j:]=np.remainder(T[j0+1:,j:]-L[j0+1:,j0,None]*T[j0,None,j:],p)
   j0+=1
   if r+j0>=stop:return r+j0
   if j0==len(T):break
  if j0:
   # trailing block exact updates; use low-memory chunks to cap temporary float arrays
   trailing=A[r+order,c1:].copy()
   U=trailing[:j0].copy()
   for k in range(j0):
    if k:U[k]=np.remainder(U[k]-L[k,:k]@U[:k],p)
    U[k]=np.remainder(U[k]*inv[k],p)
   for k in range(j0,len(T),256):
    z=min(k+256,len(T))
    A[r+k:r+z,c1:]=np.remainder(trailing[k:z]-L[k:z,:j0]@U,p)
   r+=j0
  c0=c1
 return r
def naive(A,p):
 A=A.astype(np.int64);r=0
 for j in range(A.shape[1]):
  nz=np.flatnonzero(A[r:,j])
  if not len(nz):continue
  k=r+int(nz[0]);A[[r,k]]=A[[k,r]]
  A[r,j:]=A[r,j:]*pow(int(A[r,j]),-1,p)%p
  A[r+1:,j:]=(A[r+1:,j:]-A[r+1:,j,None]*A[r,None,j:])%p
  r+=1
 return r
def selftest(p):
 rng=np.random.default_rng(p)
 for a,b,B in [(5,13,3),(13,5,4),(23,33,8),(60,72,12),(71,100,9),(150,170,64)]:
  for _ in range(6):
   k=int(rng.integers(1,min(a,b)+1));x=rng.integers(0,p,(a,k),dtype=np.int64);y=rng.integers(0,p,(k,b),dtype=np.int64);A=x@y%p
   # add zero columns pattern to exercise skipped pivots
   A[:,::7]=0
   assert naive(A,p)==fast_rank(A.copy(),p,min(a,b)+1,B),(a,b,B)
 print('selftest exact blocked elimination pass',flush=True)
graphs={0:set(E)-{(0,1),(0,2)},1:set(E)-{(0,1),(2,3)}}
p=int(sys.argv[1]);selftest(p);out={}
# grade list and ID subset from args
grades=list(map(int,sys.argv[2].split(',')));ids=list(map(int,sys.argv[3].split(',')))
for n in grades:
 q=n//8;m=n-q;R=(q+1)**2*(n+1)-q*(q+1)*(q+2)//2
 for name in ids:
  S=graphs[name];A=[g for g in P if {sortededge((g[i],g[j])) for i,j in S}==S]
  # choose longest cyclic action; ties maximize free edge orbits
  def score(g):
   ps=powers(g);return (len(ps),-sum(sortededge((g[i],g[j]))==(i,j) for i,j in S))
  g=max(A,key=score);ps=powers(g);l=len(ps);assert (p-1)%l==0,(name,l,p)
  z=root(p,l)
  tr=[sum((-1)**(j+1)*sum(trace_matching(n,m,M,h) for M in matchings(S,j)) for j in (1,2,3)) for h in ps]
  upper=[sum(pow(z,(-k*t)%l,p)*tr[t] for t in range(l))*pow(l,-1,p)%p for k in range(l)]
  assert sum(upper)==tr[0],(name,n,upper,tr)
  orbits=[];unseen=set(S)
  while unseen:
   e=min(unseen);orbit={sortededge((h[e[0]],h[e[1]])) for h in ps};unseen-=orbit;orbits.append(e)
  monoms=[]
  for i,j in orbits:
   d=[n]*6;d[i]=d[j]=q;bb=basis(d);assert len(bb)==R
   for M in bb:
    m0=Counter(dict(M));m0[(i,j)]+=m;monoms.append([m0[e] for e in E])
  mat=np.array(monoms,dtype=np.int32)
  # rational matrices: Galois conjugate characters have identical rank; one representative per character order.
  reps=[min(k for k in range(l) if math.gcd(k,l)==d) for d in set(math.gcd(k,l) for k in range(l))]
  ranks={}
  for k in sorted(reps):
   N=upper[k]+20;rng=np.random.default_rng(p+n*100+name*10+k)
   v=np.column_stack([np.zeros(N,dtype=np.int64),rng.integers(0,p,(N,4),dtype=np.int64),np.zeros(N,dtype=np.int64)])
   F=np.zeros((len(mat),N),np.int64)
   for t,h in enumerate(ps):
    X=np.ones_like(F)
    for a,(i,j) in enumerate(E):
     ii,jj=h[i],h[j]
     d=v[:,jj]-v[:,ii] if ii!=5 and jj!=5 else np.ones(N,dtype=np.int64)*(1 if jj==5 else -1)
     b=np.ones((n+1,N),np.int64)
     d=d%p
     for u in range(1,n+1):b[u]=b[u-1]*d%p
     X=X*b[mat[:,a]]%p
    F=(F+pow(z,(-k*t)%l,p)*X)%p
   rank=fast_rank(F,p,upper[k])
   assert rank<=upper[k]
   for j in range(l):
    if math.gcd(j,l)==math.gcd(k,l):ranks[j]=rank
  ans={'q':q,'order':l,'perm':g,'orbits':orbits,'upper':upper,'ranks':[ranks[k] for k in range(l)],'total':sum(ranks.values()),'expected':tr[0]}
  out[f'{n}-{name}']=ans
  print(n,name,ans,flush=True)
  Path(__file__).with_name(f'13cut-rank-{p}-{sys.argv[2]}.json').write_text(json.dumps(out,indent=2)+'\n')
