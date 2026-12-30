"""Exact modular witness of entire homogeneous centered score-force strong-electric coefficient."""
import itertools
import numpy as np
L=3;p=1000003
inv=lambda a:pow(int(a)%p,-1,p)
mod=lambda x:np.asarray(x,dtype=np.int64)%p
def dot(a,b):return int(a@b)%p
def mul(a,b):
 return mod(np.r_[int(a[0]*b[0])-int(a[1:]@b[1:]),a[0]*b[1:]+b[0]*a[1:]+np.cross(a[1:],b[1:])])
def conj(a):return mod(a*np.array([1,-1,-1,-1]))
def outer(a,b):return mod(np.outer(a,b))
def mm(a,b):return mod(a@b)
def sym(a,b):return (outer(a,b)+outer(b,a))*inv(2)%p
def shift(x,d):return tuple((v+(i==d))%L for i,v in enumerate(x))
E=[(x,y,z,d)for x,y,z in itertools.product(range(L),repeat=3)for d in range(3)]
state=1234567;U={}
for e in E:
 r=[]
 for i in range(3):
  state=(1664525*state+1013904223)&0xffffffff;r.append(state%19-9)
 s=sum(v*v for v in r);U[e]=mod(np.array([1-s,2*r[0],2*r[1],2*r[2]])*inv(1+s))
 assert dot(U[e],U[e])==1
faces=[]
for x in itertools.product(range(L),repeat=3):
 for i,j in itertools.combinations(range(3),2):
  faces.append([(x+(i,),1),(shift(x,i)+(j,),1),(shift(x,j)+(i,),-1),(x+(j,),-1)])
def calc(path,e=None,b=None):
 a=np.array([1,0,0,0],np.int64)
 for f,s in path:
  q=b if f==e else U[f];a=mul(a,q if s==1 else conj(q))
 return int(a[0])
eye=np.eye(4,dtype=np.int64)
tr=[calc(f)for f in faces]
def lin(path,e):return mod([calc(path,e,b)for b in eye])
def reverse(path):return [(e,-s)for e,s in path[::-1]]
stars={e:[i for i,f in enumerate(faces)if any(a==e for a,s in f)]for e in E}
pairs=[]
def root(path,e):
 path=list(path)
 if next(s for f,s in path if f==e)==-1:path=reverse(path)
 j=next(i for i,(f,s)in enumerate(path)if f==e)
 path=path[j:]+path[:j];assert path[0]==(e,1)
 return path[1:]
for f in E:
 assert len(stars[f])==4
 for i,j in itertools.combinations(stars[f],2):
  A=root(faces[i],f);B=root(faces[j],f);C=A+reverse(B)
  assert len({e for e,s in C})==6
  pairs.append((i,j,C))
assert len(pairs)==486
total=0;results=[];denchecks=0
for e in E:
 v=np.zeros(4,np.int64);w=v.copy();M=np.zeros((4,4),np.int64);N=M.copy();C=v.copy()
 l={i:lin(faces[i],e)for i in stars[e]}
 for i,a in l.items():
  C=mod(C+a);M=mod(M-4*outer(a,a));N=mod(N-inv(4)*outer(a,a))
 for i,j,path in pairs:
  if i in l and j in l:
   S=sym(l[i],l[j]);M=mod(M-2*S);N=mod(N-2*inv(13)*S)
  elif i in l:
   v=mod(v-2*tr[j]*l[i]);w=mod(w-2*inv(13)*tr[j]*l[i])
  elif j in l:
   v=mod(v-2*tr[i]*l[j]);w=mod(w-2*inv(13)*tr[i]*l[j])
  if any(f==e for f,t in path):
   lc=lin(path,e);v=mod(v+2*lc);w=mod(w+8*inv(39)*lc)
 c2=dot(C,C);assert c2!=0;denchecks+=1
 U0=mod(dot(C,U[e])*inv(c2)%p*C);u=mod(U[e]-U0);r2=dot(u,u);P=mod(eye-outer(C,C)*inv(c2))
 A=mod(v+2*M@U0);B=mod(w+2*N@U0);T=mod(r2*P-outer(u,u))
 X=mod(-inv(2)*(T@A%p)-inv(3)*(T@(M@u%p)%p))
 actual=dot(X,mod(B+2*N@u))
 pm=mm(P,M);pn=mm(P,N);trpmpn=int(np.trace(mm(pm,pn)))%p;trpm=int(np.trace(pm))%p;trpn=int(np.trace(pn))%p
 avg=(-r2*dot(A,mod(P@B))*inv(3)-2*inv(3)*(r2*r2%p)*((inv(5)*trpmpn-inv(15)*trpm*trpn)%p))%p
 diff=(actual-avg)*inv(72)%p
 assert diff!=0
 results.append(diff);total=(total+diff)%p
assert total==627018,(total,results)
print('L',L,'prime',p,'links',len(E),'pairs',len(pairs),'nonzero axis denominators',denchecks,'nonzero centered coefficients',sum(x!=0 for x in results),'dense sum',total)
print('PASS exact modular homogeneous centered score-force coefficient (not spectral lower)')
