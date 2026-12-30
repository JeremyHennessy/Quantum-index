"""Exact prime replay of the internal mixed detector construction. Finite rank only."""
from math import factorial as F, comb
import numpy as np
from functools import lru_cache
from itertools import product
import os
P=int(os.environ.get("MIXED_PRIME","1009"))
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def fall(n,k):return F(n)//F(n-k) if 0<=k<=n else 0
def rise(n,k):return F(n+k-1)//F(n-1) if n>0 and k>=0 else 0
def quot(n,d):
    assert d%P, (n,d)
    return (n%P)*pow(d%P,-1,P)%P
def trim(a):
    a=np.asarray(a,dtype=np.int64)%P
    while len(a)>1 and a[-1]==0:a=a[:-1]
    return a
def conv(a,b):return np.convolve(a,b)%P
def div(a,b):
    a=trim(a).copy();b=trim(b);out=np.zeros(max(1,len(a)-len(b)+1),dtype=np.int64)
    ib=pow(int(b[-1]),-1,P)
    while len(a)>=len(b) and np.any(a):
        k=len(a)-len(b);v=int(a[-1])*ib%P;out[k]=v
        a[k:k+len(b)]=(a[k:k+len(b)]-v*b)%P
        a=trim(a)
    assert not np.any(a)
    return trim(out)
@lru_cache(None)
def symbol(r,t):
    coeff=[]
    for i in range(2*r+1):
        a=np.zeros(r+1,dtype=np.int64)
        for j in range(max(0,i-r),min(i,r)+1):
            a[j]=(-1)**i*C(r,i-j)*C(r,j)%P
        coeff.append(trim(a))
    A=np.zeros(t+1,dtype=np.int64)
    for i in range(max(0,t-2*r),min(2*r,t)+1):
        j=t-i
        v=(-1)**i*F(3*r-i)*F(3*r-j)%P
        c=conv(coeff[i],coeff[j]);A[:len(c)]=(A[:len(c)]+v*c)%P
    d=t-2*r
    Q=np.array([0,-1,1],dtype=np.int64)%P
    pp=np.array([1],dtype=np.int64)
    for _ in range(abs(d)):pp=conv(pp,Q)
    out=div(A,pp) if d>=0 else conv(A,pp)
    L=6*r-2*t
    assert len(out)<=L+1,(r,t,len(out),L)
    return np.pad(out,(0,L+1-len(out)))
def echelon(rows,n):
    piv={}
    for a in rows:
        a=np.array(a,dtype=np.int64)%P
        for j,v in sorted(piv.items()):
            if a[j]:a=(a-a[j]*v)%P
        jj=np.flatnonzero(a)
        if len(jj):
            j=int(jj[0]);piv[j]=a*pow(int(a[j]),-1,P)%P
    return piv
@lru_cache(None)
def cap(D,M):
    rows=[]
    for i in range(max(0,D-M+1)):
        a=np.zeros(D+1,dtype=np.int64);a[i]=1;rows.append(a)
        a=np.zeros(D+1,dtype=np.int64);a[i+M]=1;rows.append(a)
        a=np.zeros(D+1,dtype=np.int64)
        for j in range(M+1):a[i+j]=(-1)**j*C(M,j)%P
        rows.append(a)
    ep=echelon(rows,D+1)
    keep=[i for i in range(D+1) if i not in ep]
    rr=np.eye(D+1,dtype=np.int64)
    for j,v in sorted(ep.items()):rr=(rr-v[:,None]*rr[j,:][None,:])%P
    return keep,rr[keep,:]
@lru_cache(None)
def central(n,r,j,s,k):
    t=3*r-s;E=n-3*r;a=j+s-k;L=2*s
    assert a%2==0
    SS=sum((-1)**i*C(s,i)*C(s,a-i)*F(k+i)*F(k+a-i) for i in range(max(0,a-s),min(s,a)+1))
    num=fall(n-j,t+E-k)*fall(n+j+1,t+E-k)*(-1)**s*F(2*s-a)*SS
    den=F(k)**2*C(2*s,a)*F(E-k)*rise(2*k+2,E-k)*fall(2*j,a)*F(a)*F(t)*rise(L+2,t)
    return quot(num*F(t),den*F(s)**2)
@lru_cache(None)
def spectator(E,j,J,s,k,JP):
    L=2*s;a=j+s-k;alpha=(2*j+E-J)//2;ap=(2*k+E-JP)//2;b=(J+L-JP)//2
    tot=0
    for i in range(alpha+1):
      for l in range(a+1):
        w=i+b-a;y=alpha-i
        if w<0 or w>ap or y<0 or w+y!=ap:continue
        v=(-1)**(i+l+w)*C(alpha,i)*C(a,l)*fall(2*j-i,a-l)*fall(i,l)*fall(L-b,l)*fall(b,a-l)*C(ap,w)*fall(2*k-w,y)*F(w)*fall(E-y,w)*F(y)
        tot+=v
    return quot(tot,F(ap)*rise(JP+2,ap)*fall(J,b)*F(b))
@lru_cache(None)
def trmat(r,t,J,b):
    L=6*r-2*t;JP=J+L-2*b
    Z=np.zeros((JP+1,J+1),dtype=np.int64);S=symbol(r,t)
    for i,z in product(range(J+1),range(L+1)):
      out=i+z-b
      if not 0<=out<=JP or not S[z]:continue
      v=sum((-1)**l*C(b,l)*fall(J-i,b-l)*fall(i,l)*fall(L-z,l)*fall(z,b-l) for l in range(b+1))
      Z[out,i]=(Z[out,i]+int(S[z])*(v%P))%P
    return Z
def full(q,h,anchors):
    n=8*q+h;r=q+1;m=n-q;E=n-3*r;N=n+r;NP=n+3*r
    collections=[];nc=0
    for j in anchors:
      for J in range(abs(E-2*j),E+2*j+1,2):
        if J>=N or J>6*q+5-(m%2):continue
        M=m-(N-J)//2;keep,rr=cap(J,M)
        if keep:collections.append((j,J,keep,nc));nc+=len(keep)
    # Entire nonzero low-spin quotient output sector, including lower-leaf recouplings.
    outs={};nr=0
    for k in range(min(E,max(anchors)+3*r)+1):
      if (k-anchors[0]-3*r)%2:continue
      for JP in range(abs(E-2*k),E+2*k+1,2):
        if JP>=NP:continue
        M=m-(NP-JP)//2
        keep,rr=cap(JP,M)
        if keep:outs[(k,JP)]=(rr,nr);nr+=len(keep)
    Mat=np.zeros((nr,nc),dtype=np.int64)
    for j,J,keep,i0 in collections:
      for t in range(0,3*r+1,2):
        L=6*r-2*t;s=L//2
        for a in range(0,2*min(j,s)+1,2):
          k=j+s-a
          if k>E:continue
          cc=central(n,r,j,s,k)
          if not cc:continue
          for b in range(min(J,L)+1):
            JP=J+L-2*b
            if (k,JP) not in outs:continue
            rr,ro=outs[k,JP]
            ss=spectator(E,j,J,s,k,JP)
            if not ss:continue
            block=(rr@trmat(r,t,J,b)[:,keep])%P
            Mat[ro:ro+rr.shape[0],i0:i0+len(keep)]=(Mat[ro:ro+rr.shape[0],i0:i0+len(keep)]+block*(cc*ss*(-1)**b%P))%P
    rk=len(echelon(Mat,nc))
    return nr,nc,rk
if __name__=='__main__':
  for q in [2,3,4,5]:
    h=6
    for anchors in ([0],list(range(0,q+1,2)),list(range(1,q+1,2))):
      nr,nc,rk=full(q,h,anchors)
      print('prime',P,'q,h',q,h,'anchors',anchors,'rows cols rank',nr,nc,rk,flush=True)
      assert rk==nc
