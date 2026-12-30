from math import comb,factorial
from fractions import Fraction
import numpy as np
# Exact sign/coefficient identity at boundary for all small admissible r,d.
n=0
for r in range(1,61):
    for d in range(0,r+1,2):
        S=sum((-1)**i*comb(r,i)*comb(r,d-i)*factorial(2*r-i)*factorial(2*r-d+i) for i in range(d+1))
        N=2*r-d
        C=sum((-1)**i*comb(d,i)*comb(N,r-i)*comb(N,r-d+i) for i in range(d+1))
        assert Fraction(S*factorial(d),factorial(r)**4)==C
        assert (-1)**(d//2)*C>0
        n+=1
print('exact weighted boundary transvectant coefficients:',n,flush=True)
# Odd r equianharmonic spin6 nonzero coefficient from explicit alternating symmetric sums.
for r in range(3,102,2):
    a=[comb(r,i)*comb(r,i+1)*factorial(3*(r-i))*factorial(3*(i+1)) for i in range(r)]
    assert a==a[::-1] and all(a[i]>a[i+1] for i in range((r-1)//2))
    assert sum((-1)**i*a[i] for i in range(r))>0
print('odd-r equianharmonic positive spin6 sums:',50,flush=True)

# Independently construct full highest-symbol ladder polynomials in leaf chart
# a=(1,0), b=(1,1), d=(1,x). All arithmetic exact mod prime.
p=1013
def conv(a,b):return np.convolve(a,b)%p
def trim(a):
    a=np.asarray(a,dtype=np.int64)%p
    while len(a)>1 and a[-1]==0:a=a[:-1]
    return a
def div(a,b):
    a=trim(a).copy();b=trim(b);out=np.zeros(max(1,len(a)-len(b)+1),dtype=np.int64)
    ib=pow(int(b[-1]),-1,p)
    while len(a)>=len(b) and np.any(a):
        k=len(a)-len(b);v=int(a[-1])*ib%p;out[k]=v
        a[k:k+len(b)]=(a[k:k+len(b)]-v*b)%p
        a=trim(a)
    assert not np.any(a)
    return trim(out)
def echelon(rows,n):
    rows=[np.asarray(x,dtype=np.int64)%p for x in rows]
    piv={}
    for a in rows:
        for j,v in sorted(piv.items()):
            if a[j]:a=(a-a[j]*v)%p
        jj=np.flatnonzero(a)
        if len(jj):
            j=int(jj[0]);a=a*pow(int(a[j]),-1,p)%p;piv[j]=a
    return piv
def normalize_symbol(r,t):
    # C_i coefficient of s0^i s1^(3r-i) in B.
    C=[]
    for i in range(2*r+1):
        a=np.zeros(r+1,dtype=np.int64)
        for j in range(max(0,i-r),min(i,r)+1):
            a[j]=(-1)**i*comb(r,i-j)*comb(r,j)%p
        C.append(trim(a))
    fac=[factorial(i)%p for i in range(3*r+1)]
    A=np.zeros(t+1,dtype=np.int64)
    for i in range(max(0,t-2*r),min(2*r,t)+1):
        j=t-i
        v=(-1)**i*fac[3*r-i]*fac[3*r-j]%p
        c=conv(C[i],C[j]);A[:len(c)]=(A[:len(c)]+v*c)%p
    d=max(0,t-2*r)
    Q=np.array([0,(-1)%p,1],dtype=np.int64) # x(x-1)
    qpow=np.array([1],dtype=np.int64)
    for _ in range(d):qpow=conv(qpow,Q)
    P=div(A,qpow)
    L=6*r-2*t
    assert len(P)==L+1 and P[0]!=0 and P[-1]!=0 and int(sum(P))%p!=0,(r,t,L,P)
    return P
def ladder_rank(q,h):
    r=q+1;m=7*q+h;E=5*q+h-3;all_constraints=[]
    for ell in range(r//2+1):
        t=3*r-2*ell-(r%2)
        if t<2*r:continue
        L=6*r-2*t;P=normalize_symbol(r,t)
        c=3*r-2*ell-(r%2);M=m-c;R=E+L
        roots=[]
        for i in range(max(0,R-M+1)):
            a=np.zeros(R+1,dtype=np.int64);a[i]=1;roots.append(a)
            a=np.zeros(R+1,dtype=np.int64);a[i+M]=1;roots.append(a)
            a=np.zeros(R+1,dtype=np.int64)
            for j in range(M+1):a[i+j]=(-1)**j*comb(M,j)%p
            roots.append(a)
        ep=echelon(roots,R+1)
        rem=np.zeros((R+1,E+1),dtype=np.int64)
        for i in range(E+1):rem[i:i+len(P),i]=P
        for j,v in sorted(ep.items()):rem=(rem-v[:,None]*rem[j,:][None,:])%p
        all_constraints.extend(rem)
    rk=len(echelon(all_constraints,E+1))
    assert rk==E+1,(q,h,rk,E+1)
    return rk
for q in [13,15,24,26]:
    for h in [0,3,7]:
        print('actual isolated j0 deep ladder exact prime rank',q,h,ladder_rank(q,h),flush=True)
