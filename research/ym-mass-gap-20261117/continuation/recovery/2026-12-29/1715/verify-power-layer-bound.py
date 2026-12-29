import itertools,math
count=0
for r in range(1,100):
 for k in range(r):
  d=r-(k+1)//2
  ls=[l for l in range(r) if 2*r-1-2*l>=k+1]
  assert ls==list(range(d));count+=1
  # max in l,m occurs at l=m, then max l; check all diagonal values.
  vals=[2*l+min(d,d+r-1-2*l)-1+(d-1) for l in range(d)]
  assert vals==sorted(vals);count+=1
  assert vals[-1]==3*d-4+min(d,r-d+1);count+=1
  assert k+vals[-1]<=3*r-3;count+=1
for r in range(1,35):
 for d in range(1,r+1):
  mx=max(l+m+min(d,d+r-1-2*l,d+r-1-2*m)-1+d-1 for l,m in itertools.product(range(d),repeat=2))
  assert mx==3*d-4+min(d,r-d+1);count+=1
for n in range(8,300):
 q=n//8
 for de,ep in [(0,0),(0,q),(q,0),(q,q),(q//2,q//3)]:
  m=n-q;R=m+max(de,ep)
  assert 3*R-3<3*n+de+ep;count+=1
print('Exact x-adic layer, binary-length and moving-grade comparisons:',count)
