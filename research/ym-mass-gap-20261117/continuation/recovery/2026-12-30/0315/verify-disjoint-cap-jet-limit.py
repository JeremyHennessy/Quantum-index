"""Independent exact arithmetic check of limiting four-corner jet row independence.
For q→∞ at fixed b,D, column monomials (1−x)^i(1−z)^j, i+j≥D, i,j≤D.
Full modular row rank proves rational row rank, not full finite-q threshold."""
from math import comb
def rank_mod(a,p):
    a=[[x%p for x in row] for row in a]; k=0
    for j in range(len(a[0])):
        i=next((i for i in range(k,len(a)) if a[i][j]),None)
        if i is None: continue
        a[i],a[k]=a[k],a[i]; inv=pow(a[k][j],-1,p)
        a[k]=[v*inv%p for v in a[k]]
        for i in range(k+1,len(a)):
            v=a[i][j]
            if v: a[i]=[(x-v*y)%p for x,y in zip(a[i],a[k])]
        k+=1
        if k==len(a): return k
    return k
def deriv(i,j,u,v,x,z):
    if i<u or j<v:return 0
    return (-1)**(u+v)*comb(i,u)*comb(j,v)*(1-x)**(i-u)*(1-z)**(j-v)
count=0
for b in range(1,7):
    for D in range(b+1,2*b+1):
        a=D-b; cols=[(i,j) for i in range(D+1) for j in range(D+1) if i+j>=D]
        rows=[[deriv(i,j,u,v,x,z) for i,j in cols] for x,z in [(-3,0),(5,0),(0,-3),(0,5)] for u in range(a) for v in range(a-u)]
        for p in [65521,32401]:
            r=rank_mod(rows,p)
            assert r==len(rows)==2*a*(a+1),(b,D,p,r,len(rows))
            count+=1
        print(b,D,len(cols),len(rows),len(cols)-len(rows))
print('PASS',count,'exact rational row-rank certificates via two prime reductions')
def fall(x,i,p):
    out=1
    for j in range(i):out=out*(x-j)%p
    return out
count=0
for q in [31,64,127,1024]:
  for h in range(7):
    b=6-h; L=q-b; r=q+1
    for D in range(2*b+1):
      P=L+D;k=2*L+D;a=max(0,D-b)
      cols=[(i,j) for i in range(D+1) for j in range(D+1) if i+j>=D]
      pts=[]
      for z in range(a):
        for ell in range(a-z):
          for x in [-3*r+ell,k-z+3*r-ell]:
            pts.extend([(x,z),(z,x)])
      assert len(set(pts))==len(pts)==2*a*(a+1)
      for p in [65521,32401]:
        rows=[[fall(P-x,i,p)*fall(P-z,j,p)%p for i,j in cols] for x,z in pts]
        assert (rank_mod(rows,p) if rows else 0)==len(pts)
        count+=1
print('PASS',count,'finite exact two-prime cap-rank checks')
