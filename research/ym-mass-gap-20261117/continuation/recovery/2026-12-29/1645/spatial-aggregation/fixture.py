import numpy as np, math, json
exact=0; numeric=0; rows=[]
for L in (4,6,8,10,12):
 p=L*L; edges=[]
 for y in range(L):
  for z in range(L):
   i=y*L+z
   edges += [(i, ((y+1)%L)*L+z),(i,y*L+(z+1)%L)]
 K=np.zeros((p,p),dtype=np.int64)
 for i,j in edges:
  K[i,i]+=1; K[j,j]+=1; K[i,j]-=1; K[j,i]-=1
 D=np.zeros((p-1,p),dtype=np.int64); D[:,0]=-1; D[:,1:]=np.eye(p-1,dtype=np.int64)
 M=D@D.T; Kr=K[1:,1:]
 assert np.array_equal(M,np.eye(p-1,dtype=np.int64)+np.ones((p-1,p-1),dtype=np.int64))
 assert np.array_equal(D.T@Kr@D,K)
 assert len(edges)==2*p and all(((i//L+i%L+j//L+j%L)%2)==1 for i,j in edges)
 exact+=2+len(edges)
 w,P=np.linalg.eigh(M.astype(float)); Ms=(P*np.sqrt(w))@P.T
 rel=np.linalg.eigvalsh(Ms@Kr@Ms); full=np.linalg.eigvalsh(K.astype(float))[1:]
 assert np.max(np.abs(rel-full))<1e-9
 numeric+=1
for L in (8,16,24,32,48,64,96,128):
 ky=2*np.pi*np.fft.fftfreq(L); kz=ky.copy()
 lam=4*np.sin(ky[:,None]/2)**2+4*np.sin(kz[None,:]/2)**2
 omega=np.sqrt(lam); mask=omega>0; p=L*L
 # one black cell four edge gradients at origin
 nbr=[(1,0),(-1,0),(0,1),(0,-1)]
 for t in (L/4,L/2,float(L)):
  Ghat=np.zeros((L,L)); Ghat[mask]=.5*np.exp(-t*omega[mask])/omega[mask]
  G=np.fft.ifft2(Ghat).real
  C=.375*np.sum(lam*np.exp(-2*t*omega))/p
  cc=np.zeros((4,4))
  for i,(a,b) in enumerate(nbr):
   for j,(c,d) in enumerate(nbr):
    cc[i,j]=G[0,0]-G[a%L,b%L]-G[c%L,d%L]+G[(a-c)%L,(b-d)%L]
  diag=.75*np.sum(cc*cc) # half black cells per p, Wick 3/2
  cross=C-diag
  assert cross>=-1e-14
  rows.append({"L":L,"t":t,"plane_C_times_t4":C*t**4,"diag_times_t6":diag*t**6,"cross_fraction":cross/C,"full_engineering_h_minus5_cross":L**5*cross/3})
  numeric+=1
print(json.dumps({"exact_counts":exact,"numeric_checks":numeric,"scaling":rows},indent=2))
