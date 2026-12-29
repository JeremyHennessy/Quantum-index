import numpy as np, math, json
# Independent sine/direct matrix tests and exact combinatorial cell edge counts
exact=0; numeric=0; report=[]
for L in range(2,31):
 p=L*L; edges=[]; owners=[]
 for y in range(L):
  for z in range(L):
   i=y*L+z
   for dy,dz in [(1,0),(0,1)]:
    yy,zz=y+dy,z+dz
    if yy<L and zz<L:
     j=yy*L+zz; edges.append((i,j)); owners.append(i if (y+z)%2==0 else j)
    else: edges.append((i,-1)); owners.append(i if (y+z)%2==0 else -1)
   if y==0: edges.append((i,-1)); owners.append(i if (y+z)%2==0 else -1)
   if z==0: edges.append((i,-1)); owners.append(i if (y+z)%2==0 else -1)
 assert len(edges)==2*L*(L-1)+4*L
 assert all(sum(o==i for o in owners)==4 for i in range(p) if ((i//L+i%L)%2)==0)
 exact+=1+sum(((i//L+i%L)%2)==0 for i in range(p))
 if L not in (4,8,12,16,24,30): continue
 K=np.zeros((p,p)); B=np.zeros((len(edges),p))
 for e,(i,j) in enumerate(edges):
  B[e,i]=1
  if j>=0:B[e,j]=-1
 K=B.T@B
 w,P=np.linalg.eigh(K); omega=np.sqrt(w)
 sine=[]
 for m in range(1,L+1):
  for n in range(1,L+1): sine.append(4-2*math.cos(math.pi*m/(L+1))-2*math.cos(math.pi*n/(L+1)))
 assert np.max(np.abs(w-np.sort(sine)))<1e-12
 numeric+=1
 for t in (max(1,L/4),max(1,L/2),float(L)):
  C=(P*(.5*np.exp(-t*omega)/omega))@P.T
  edge=B@C@B.T
  full=1.5*np.sum(edge*edge)/p
  spectral=.375*np.sum(w*np.exp(-2*t*omega))/p
  assert abs(full-spectral)<1e-12
  diag=0
  for i in range(p):
   ids=np.where(np.array(owners)==i)[0]
   if len(ids): diag+=1.5*np.sum(edge[np.ix_(ids,ids)]**2)/p
  cross=full-diag
  assert cross>=-1e-12
  report.append({"L":L,"t":t,"full_times_t4":full*t**4,"diagonal_times_t6":diag*t**6,"cross_fraction":cross/full})
  numeric+=2
print(json.dumps({"exact_counts":exact,"numeric_checks":numeric,"scaling":report},indent=2))
