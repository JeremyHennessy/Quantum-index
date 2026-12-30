from math import comb
from itertools import product

# Independent exact finite-characteristic rank (large prime, exact arithmetic).
# Verifies actual three-powered binary forms, not the full six-carrier map.
p=65521
def rank(A,ncols):
    a=[row[:] for row in A]
    r=0
    for j in range(ncols):
        i=next((i for i in range(r,len(a)) if a[i][j]%p),None)
        if i is None: continue
        a[r],a[i]=a[i],a[r]
        inv=pow(a[r][j]%p,-1,p)
        a[r]=[(x*inv)%p for x in a[r]]
        for k in range(r+1,len(a)):
            v=a[k][j]%p
            if v: a[k]=[(x-v*y)%p for x,y in zip(a[k],a[r])]
        r+=1
        if r==len(a): break
    return r
def quotient(R,M): return max(0,R+1-3*max(0,R-M+1)) if R>=0 else 0
n=0
for R in range(31):
    for M in range(1,33):
        rows=[]
        for s in range(max(0,R-M+1)):
            # polynomial coefficient indexed by u degree
            row=[0]*(R+1);row[s+M]=1;rows.append(row)
            row=[0]*(R+1);row[s]=1;rows.append(row)
            row=[0]*(R+1)
            for i in range(M+1):row[s+i]=comb(M,i)*(-1)**(M-i)%p
            rows.append(row)
        assert R+1-rank(rows,R+1)==quotient(R,M)
        n+=1
print('exact binary apolar rank diagnostics',n)
def cg_mult(N,J):
    # Three equal SU2 carrier highest weights; couple two first.
    return sum(abs(k-N)<=J<=k+N and (k+N-J)%2==0 for k in range(0,2*N+1,2))
n=0
for N in range(1,52):
    for J in range(3*N+1):
        if (3*N-J)%2: continue
        d=(3*N-J)//2;c=max(0,d-N);R=d-3*c
        assert cg_mult(N,J)==max(0,R+1)
        n+=1
print('independent triple highest-weight multiplicity checks',n)
def dim(E,w,N,m,local=False):
    s=0
    for J in range(abs(E-w),E+w+1,2):
        if J>3*N or (3*N-J)%2: continue
        d=(3*N-J)//2;c=max(0,d-N);R=d-3*c;M=m-c
        assert M>0
        if local and d<(3*m+1)//2-1: continue
        s+=quotient(R,M)
    return s
n=0
mins={}
for q,h in product(range(8,501),range(8)):
    n0=8*q+h;m=n0-q;r=q+1;N=n0+r;E=n0-3*r
    S=dim(E,2*q,N,m);T=dim(E,2*q+6*r,N+2*r,m);Sl=dim(E,2*q,N,m,True)
    S_expected=(17*q*q+(4*h-1)*q+2*h-4)//2
    T_expected=(3*q+2*h-11)*(3*q+2*h-10)//2+(q+h-7)**2//4
    eps=m%2; imax=(3*q+8-h-eps)//2
    assert (3*q+8-h-eps)%2==0
    Sl_expected=(q+1)*(4*q+h-2)+(imax-q)*(6*q+h-2)-(imax*(imax+1)-q*(q+1))//2
    assert (S,T,Sl)==(S_expected,T_expected,Sl_expected),(q,h,S,T,Sl,S_expected,T_expected,Sl_expected)
    assert Sl>T
    mins[h]=min(mins.get(h,10**20),Sl-T)
    n+=1
print('all residue exact maximum-anchor dimension checks',n,'minimum positive deficit by residue',mins)
for q in [8,16,64,256,500]:
    h=0;n0=8*q+h;m=n0-q;r=q+1;N=n0+r;E=n0-3*r
    S=dim(E,2*q,N,m);T=dim(E,2*q+6*r,N+2*r,m);Sl=dim(E,2*q,N,m,True)
    print(f'q={q} h=0: S={S}, T={T}, S_local={Sl}, local excess={Sl-T}, ratio={(Sl-T)/q**2:.8f}')
from fractions import Fraction as F
assert (-F(1,3)+F(7,2)-F(35,8))-(-F(3,4)**3/3+F(7,2)*F(3,4)**2-F(35,8)*F(3,4))==F(47,192)
# independent exact finite counts for full top-quarter central block
for q in [16,32,64,128,256,512,1024]:
    for h in [0,3,7]:
        n0=8*q+h;m=n0-q;r=q+1;N=n0+r;E=n0-3*r;j0=(3*q+3)//4
        S=sum(dim(E,2*j,N,m,True) for j in range(j0,q+1))
        T=sum(dim(E,2*j+6*r,N+2*r,m) for j in range(j0,q+1))
        assert S>T
        print(f'top quarter q={q} h={h}: S={S} T={T} excess={S-T} excess/q³={(S-T)/q**3:.8f}')
