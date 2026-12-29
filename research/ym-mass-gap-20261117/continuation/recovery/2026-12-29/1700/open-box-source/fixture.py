import numpy as np, itertools, math, json
exact=0; numeric=0; spectra=[]; shell=[]
for n in (2,3,4,5,6):
 V=list(itertools.product(range(n),repeat=3)); vi={v:i for i,v in enumerate(V)}
 edges=[]; ei={}
 for x in V:
  for i in range(3):
   if x[i]+1<n:
    y=list(x);y[i]+=1;y=tuple(y);ei[(x,i)]=len(edges);edges.append((x,y,i))
 d0=np.zeros((len(edges),len(V)),dtype=np.int64)
 for e,(x,y,i) in enumerate(edges):d0[e,vi[x]]=-1;d0[e,vi[y]]=1
 faces=[]
 for x in V:
  for i,j in itertools.combinations(range(3),2):
   if x[i]+1<n and x[j]+1<n:
    a=list(x);a[i]+=1;a=tuple(a)
    b=list(x);b[j]+=1;b=tuple(b)
    faces.append((ei[(x,i)],ei[(a,j)],ei[(b,i)],ei[(x,j)]))
 d1=np.zeros((len(faces),len(edges)),dtype=np.int64)
 for f,ids in enumerate(faces):d1[f,list(ids)]=[1,1,-1,-1]
 assert np.all(d1@d0==0)
 # deterministic tree parent first positive coordinate decrement
 path=np.zeros((len(V),len(edges)),dtype=np.int64);tree=set()
 for x in V:
  if x==(0,0,0):continue
  i=next(i for i in range(3) if x[i]>0); y=list(x);y[i]-=1;y=tuple(y)
  e=ei[(y,i)];path[vi[x]]=path[vi[y]];path[vi[x],e]+=1;tree.add(e)
 nt=[e for e in range(len(edges)) if e not in tree]
 D=np.zeros((len(nt),len(edges)),dtype=np.int64)
 for k,e in enumerate(nt):
  x,y,i=edges[e];D[k,e]=1;D[k]+=path[vi[x]]-path[vi[y]]
 B=d1[:,nt];M=D@D.T
 assert np.array_equal(D[:,nt],np.eye(len(nt),dtype=np.int64))
 assert np.all(D@d0==0)
 assert np.array_equal(B@D,d1)
 exact+=4+len(nt)
 w,P=np.linalg.eigh(M.astype(float));Ms=(P*np.sqrt(w))@P.T
 K=Ms@B.T@B@Ms
 eig=np.linalg.eigvalsh(K)
 target=[]
 for m in itertools.product(range(n),repeat=3):
  r=sum(x>0 for x in m)
  if r>=2: target += [sum(4*math.sin(math.pi*x/(2*n))**2 for x in m)]*(r-1)
 assert len(target)==len(nt)
 assert np.max(np.abs(eig-np.sort(target)))<1e-8
 numeric+=1;spectra.append({"n":n,"transverse":len(nt),"low":float(eig[0])})
for n,delta in [(256,.1),(512,.1),(1024,.1),(2048,.05),(4096,.025)]:
 low=max(1,math.ceil(n*delta/(3*math.pi))); high=math.floor(n*delta/(2*math.pi))
 m=np.arange(low,high+1); la=4*np.sin(np.pi*m/(2*n))**2
 w2=la[:,None,None]+la[None,:,None]+la[None,None,:]
 assert np.min(2*np.sqrt(w2))>delta and np.max(2*np.sqrt(w2))<2*delta
 weight=.75*np.sum(w2)/(3*(n-1)*n*n) # two transverse modes, 3 colors
 shell.append({"n":n,"delta":delta,"selected_modes":2*w2.size,"weight_div_delta5":float(weight/delta**5)})
 numeric+=1
print(json.dumps({"exact_checks":exact,"numeric_checks":numeric,"spectra":spectra,"strict_shell":shell},indent=2))
