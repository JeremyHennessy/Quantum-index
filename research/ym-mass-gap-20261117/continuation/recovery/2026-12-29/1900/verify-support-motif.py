from itertools import product
checks=0
for L in (2,4,6,8):
 N=L**3
 ori=((0,1),(0,2),(1,2))
 def ind(o,r):return o*N+(r[0]*L+r[1])*L+r[2]
 cases=[[i%7-3 if i%11==0 else 0 for i in range(3*N)],
        [-7 if i==ind(1,(L-1,1,0)) else 0 for i in range(3*N)],
        [i%7-3 for i in range(3*N)]]
 for q in cases:
  totals=[0,0,0];active=ma=0;occ=[0]*len(q)
  for J in product(range(L),repeat=3):
   vals=[]
   for o in range(3):
    c=3-sum(ori[o])
    for k in (0,1):
     r=list(J); r[c]=(r[c]+k)%L
     i=ind(o,r); vals.append(q[i]);occ[i]+=1;checks+=1
   totals[0]+=(N//2)*sum(vals);totals[1]+=(N//2)*sum(map(abs,vals));totals[2]+=(N//2)*sum(x*x for x in vals)
   a=max(map(abs,vals));active+=bool(a);ma+=a
  for x in occ:assert x==2;checks+=1
  assert totals==[N*sum(q),N*sum(map(abs,q)),N*sum(x*x for x in q)];checks+=3
  assert active<=2*sum(x!=0 for x in q);assert ma<=2*sum(map(abs,q));checks+=2
# strictly interior face assignment for all shifts at b=4
b=4
for o in ori:
 for x in product(range(b),repeat=3):
  vertices=[tuple((x[i]+sum(j==i for j in subset))%b for i in range(3)) for subset in ((),(o[0],),(o[1],),o)]
  good=[z for z in product(range(b),repeat=3) if all((v[i]-z[i])%b!=0 for v in vertices for i in range(3))]
  assert good;checks+=1
print('PASS',checks,'exact integer motif, multiplicity, norm, support and shifted interior grid checks; structural fixture only.')
