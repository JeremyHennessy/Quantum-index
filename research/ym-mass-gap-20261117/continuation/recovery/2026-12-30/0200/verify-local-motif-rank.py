# Exact rational-quaternion certificate reduced modulo prime; integer arithmetic only.
from itertools import product,combinations
P=1000003;L=6;state=1234567
def mul(a,b):
 w,x,y,z=a;v,i,j,k=b
 return ((w*v-x*i-y*j-z*k)%P,(w*i+x*v+y*k-z*j)%P,(w*j-x*k+y*v+z*i)%P,(w*k+x*j-y*i+z*v)%P)
def inv(a):return (a[0],-a[1]%P,-a[2]%P,-a[3]%P)
def neg(a):return tuple(-x%P for x in a)
unit=[(0,1,0,0),(0,0,1,0),(0,0,0,1)]
sites=list(product(range(L),repeat=3)); links=[(x,d) for x in sites for d in range(3)]; ix={e:i for i,e in enumerate(links)}
q=[]
for e in links:
 r=[]
 for _ in range(3):
  state=(1664525*state+1013904223)&0xffffffff;r.append(state%19-9)
 s=sum(v*v for v in r);zu=pow(1+s,-1,P)
 q.append(tuple(v*zu%P for v in (1-s,2*r[0],2*r[1],2*r[2])))
 assert sum(v*v for v in q[-1])%P==1
def shift(x,d):return tuple((v+(i==d))%L for i,v in enumerate(x))
faces=[]
for x in sites:
 for i,j in combinations(range(3),2):
  fs=[(ix[x,i],1),(ix[shift(x,i),j],1),(ix[shift(x,j),i],-1),(ix[x,j],-1)]
  faces.append(fs)
motif=[i for i,(x,d) in enumerate(links) if x[d]==2 and all(x[c] in (2,3) for c in range(3) if c!=d)]
cols=[(i,a) for i in motif for a in range(3)]; ci={v:j for j,v in enumerate(cols)};ms=set(motif)
assert len(motif)==12
def factor(i,sg):return q[i] if sg==1 else inv(q[i])
def diff(i,sg,a):return mul(unit[a],q[i]) if sg==1 else neg(mul(inv(q[i]),unit[a]))
def diff2(i,sg,a,b):return mul(mul(unit[a],unit[b]),q[i]) if sg==1 else mul(mul(inv(q[i]),unit[b]),unit[a])
def trace(fs):return mul(mul(mul(fs[0],fs[1]),fs[2]),fs[3])[0]
gradient=[0]*(3*len(links));affected=[]
for fs in faces:
 base=[factor(i,sg) for i,sg in fs]
 row=[0]*len(cols)
 for j,(i,sg) in enumerate(fs):
  for a in range(3):
   ff=base.copy();ff[j]=diff(i,sg,a);v=-trace(ff)%P
   gradient[3*i+a]=(gradient[3*i+a]+v)%P
   if i in ms:row[ci[i,a]]=v
 if any(i in ms for i,sg in fs):affected.append((fs,row))
assert len(affected)==30
G=[0]*len(cols)
for fs,row in affected:
 base=[factor(i,sg) for i,sg in fs]
 for l,(j,sgj) in enumerate(fs):
  if j not in ms:continue
  for b in range(3):
   cj=ci[j,b]
   for k,(i,sgi) in enumerate(fs):
    for a in range(3):
     ff=base.copy()
     if k==l:ff[k]=diff2(i,sgi,a,b)
     else:ff[k]=diff(i,sgi,a);ff[l]=diff(j,sgj,b)
     h=-trace(ff)%P
     G[cj]=(G[cj]+2*gradient[3*i+a]*h)%P
def rank(rows):
 t=[r.copy() for r in rows];n=0;piv=[]
 for col in range(len(cols)):
  j=next((j for j in range(n,len(t)) if t[j][col]),None)
  if j is None:continue
  t[n],t[j]=t[j],t[n];v=pow(t[n][col],-1,P);t[n]=[(w*v)%P for w in t[n]]
  for j in range(n+1,len(t)):
   v=t[j][col]
   if v:t[j]=[(a-v*b)%P for a,b in zip(t[j],t[n])]
  piv.append(col);n+=1
  if n==len(t):break
 return n,piv
rows=[r for _,r in affected]
a,pa=rank(rows);b,pb=rank(rows+[G])
assert a==30 and b==31,(a,b)
print('PASS exact rational-reduction local rank',a,b,'pivots',pb)
