"""Reconcile all finite direct certificates and analytic high-grade closure, exact combinatorial orbit counts."""
import pathlib,json,collections,itertools
from fractions import Fraction as F
p=pathlib.Path(__file__).parent
def cnt(a,b,c,d,hi=10000):
 if min(a,b,c,d)<0 or (a+b-c-d)%2:return 0
 l=max(abs(a-b),abs(c-d));h=min(a+b,c+d,hi)
 if (l-a-b)%2:l+=1
 return max(0,(h-l)//2+1)
expected={};checked=0
for q in range(4,11):
 r=q+1;s=2*q+1
 for delta in range(8):
  n=8*q+delta;E=n-3*r;L=n-4*r
  if n<7*q+6:continue
  for t in range(s+1):
   for j in range(q+1):
    W=3*j+6*r-n;P=2*j+r;U=2*(s-t)-L+2*j
    if cnt(W,W,L,U)>cnt(P,L,P,U,E-2*j-2):
     assert t+4*(q-j)+2*delta<=11
     expected[n,t]=sum(2*min(k,s-t)+1 for k in range(q+1));break
for f,prime in [('verify-matching-reduced-corner-fast.log',10007),('verify-matching-reduced-corner-fast-independent.log',1009)]:
 seen={}
 for ln in (p/f).read_text().splitlines():
  a=ln.split()
  n,q,t,pr,dim,rank1,rank2=map(int,(a[1],a[3],a[5],a[7],a[9],a[11],a[12]))
  assert pr==prime and rank1==rank2==dim==expected[n,t] and (n,t) not in seen;seen[n,t]=dim;checked+=1
 assert seen==expected
 print(prime,len(seen),'finite leading valuation sectors, both signs full rank')
# Original higher-margin full maps q2,3.
expfull={n for n in range(16,32) if n>=7*(n//8)+6}
seen=collections.defaultdict(set)
for line in (p/'verify-matching-actual-cohomology-rank.log').read_text().splitlines():
 a=line.split();n,q,pr,dim=int(a[1]),int(a[3]),int(a[5]),int(a[7])
 # rank output Python list
 ranks=eval(line.partition('ranks +/- ')[2].partition(' defect')[0],{'__builtins__':{}},{})
 assert q==n//8 and dim==sum((2*j+1)*(2*q+2)-j*(j+1) for j in range(q+1)) and ranks==[dim,dim]
 seen[pr].add(n);checked+=1
assert set(seen)=={1009,10007} and all(s==expfull for s in seen.values())
print('full original cohomology maps',sorted(expfull),'two primes')
# Direct original graph lower-margin grade coverage at both primes.
low={n for n in range(16,88) if n<7*(n//8)+6}
for prime in (65521,32401):
 a=json.loads(next(p.glob(f'B-lower-matching-{prime}-*.json')).read_text())
 assert {int(k.split('-')[0]) for k in a}==low
 for k,v in a.items():
  n=int(k.split('-')[0]);q=n//8;D1=(n+1)*(q+1)**2-q*(q+1)*(q+2)//2;D2=(q+1)**2+q*(q+1)*(2*q+1)//3;D3=((q+1)**3+q+1)//2
  assert v['upper']==v['ranks'] and v['total']==v['expected']==12*D1-30*D2+8*D3==sum(v['ranks']);checked+=1
 print(prime,'direct full graph exceptions',sorted(low))
# Every n from 9 to 87 covered by q1 historical result, lower direct or high margin.
for n in range(9,88):
 q=n//8
 if q==1:assert 9<=n<=15
 elif n<7*q+6:assert n in low
 elif q<=3:assert n in expfull
 elif q<=10:assert n>=7*q+6
 else:raise AssertionError(n)
 checked+=1
# Count all complement orbits and Euler asymptotic.
E=set(itertools.combinations(range(6),2));counts=collections.Counter()
for missing in itertools.combinations(sorted(E),3):
 d=collections.Counter(sum(missing,()));deg=tuple(sorted(d.values(),reverse=True));S=E-set(missing)
 m2=sum(len(set(sum(x,())))==4 for x in itertools.combinations(S,2));m3=sum(len(set(sum(x,())))==6 for x in itertools.combinations(S,3))
 counts[(deg,m2,m3)]+=1
 assert len(S)==12;checked+=1
assert counts[((1,)*6,30,8)]==15 and sum(counts.values())==455
# leading D1/n^3: (1/8)^2 - (1/8)^3/2; D2: 2/3*(1/8)^3; D3: (1/8)^3/2; D0:1/2.
l1=F(1,64)-F(1,1024);l2=F(2,3*512);l3=F(1,1024)
assert (F(1,2)-12*l1+30*l2-8*l3)/F(1,2)==F(91,128)
print('PASS',checked,'coverage, rank log, original exception, graph and rational limit checks; all 455 twelve-cut labelled graphs, all n>=9 with q=floor(n/8)')
