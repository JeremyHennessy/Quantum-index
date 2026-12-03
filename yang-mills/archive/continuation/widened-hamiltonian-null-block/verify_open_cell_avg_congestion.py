"""Exact leaf-to-root swap geometry and averaging checks for small 4D cores."""
from collections import Counter
from itertools import product

AX = range(4)
def shift(x, axis, step):
    return tuple(v + (step if j==axis else 0) for j,v in enumerate(x))

def path_steps(r,x):
    return [(j,1 if x[j]>r[j] else -1) for j in AX for _ in range(abs(x[j]-r[j]))]

def walk(r, steps):
    for axis,step in steps:r=shift(r,axis,step)
    return r

for m in range(1,5):
    core=tuple(product(range(1,m+1), repeat=4))
    hits=Counter()
    for r in core:
        for x in core:
            for i in AX:
                if x[i]==m:continue
                steps=path_steps(r,x)+[(i,1)]; n=len(steps)-1; used=set()
                while n and steps[n-1][0]>i:
                    j,s=steps[n-1]; u=walk(r,steps[:n-1]); z=u if s==1 else shift(u,j,-1)
                    face=z,i,j
                    assert face not in used
                    used.add(face); hits[face]+=1
                    steps[n-1],steps[n]=steps[n],steps[n-1];n-=1
                assert len(used)<=3*(m-1)
                if n and steps[n-1]==(i,-1):del steps[n-1:n+1]
                assert steps==path_steps(r,shift(x,i,1))
    assert all(cnt==2*z[j]*(m-z[j])*m**3 for (z,i,j),cnt in hits.items())
    assert all(2*cnt<=m**5 for cnt in hits.values())

for b in range(2,8):
    pre=Counter();seam=Counter()
    def clamp(x): return tuple(max(1,min(b-1,v)) for v in x)
    for x in product(range(b+1),repeat=4):
      for i in AX:
        if x[i]==b:continue
        normal=[j for j in AX if j!=i and x[j] in (0,b)]
        if len(normal)>1:continue
        y=shift(x,i,1);u=clamp(x);v=clamp(y)
        if u!=v:pre[u,v]+=1
        if normal:
            j=normal[0]
            if j<i or (x[i] not in (0,b-1)):
                lower=x if x[j]==0 else shift(x,j,-1)
                seam[lower,*sorted((i,j))]+=1
    assert max(pre.values(),default=0)<=4
    assert max(seam.values(),default=0)<=1
print("Averaged core congestion and visible preimages/seam exclusivity passed.")
