"""Exact parity-resolved Feshbach enclosure for the full invariant pair."""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy
import sys

pilot=Path(sys.argv[1])
assert sha256(pilot.read_bytes()).hexdigest()=="303ec49e2794611409bda0c66a23ccdb555e339b7db96625c16f2f044743ccfc"
p=runpy.run_path(str(pilot))
s,x,y,d,z=(p[k] for k in ('s','x','y','d','z'))
mean,kinetic,casimir,moment=(p[k] for k in ('mean','kinetic','casimir','moment'))

def parity_basis(N, parity):
    basis=[]
    for n in range(N+1):
        for k in range(n//2+1):
            for i in range((n-2*k)//2+1):
                j=n-2*k-i
                if i==j:
                    if parity==1: basis.append((n,x**i*y**j*d**k))
                    continue
                A=x**i*y**j*d**k
                B=x**j*y**i*d**k
                basis.append((n,A+parity*B))
    return basis

def gram_product(L,R):
    A=s.Poly(L,*z).terms()
    B=s.Poly(R,*z).terms()
    return sum((F(a)*F(b)*moment(*(i+j for i,j in zip(u,v))) for u,a in A for v,b in B),F(0))

def symmetric_matrix(basis, op):
    cols=[op(v) for v in basis]
    n=len(basis)
    M=s.zeros(n)
    for i in range(n):
        for j in range(i,n):
            a=gram_product(basis[i],cols[j])
            M[i,j]=M[j,i]=s.Rational(a.numerator,a.denominator)
    return M

def setting(N, parity):
    b=parity_basis(N,parity)
    k=next(i for i,(n,_) in enumerate(b) if n==N)
    G=symmetric_matrix([v for _,v in b], lambda f:f)
    K=symmetric_matrix([v for _,v in b], kinetic)
    W=symmetric_matrix([v for _,v in b], lambda f:s.expand((x+y)*f))
    U=G-G[:,:k]*G[:k,:k].inv()*G[:k,:]
    assert U[:k,:]==s.zeros(k,len(b)) and U[:,:k]==s.zeros(len(b),k)
    return [tuple(tuple(F(M[i,j]) for j in range(M.cols)) for i in range(M.rows)) for M in (G,K,W,U)]

def nnegative(M):
    # Exact symmetric Schur elimination by nonzero diagonal pivots.
    n=len(M)
    count=0
    for i in range(n):
        if not M[i][i]:
            j=next((j for j in range(i+1,n) if M[j][j]),None)
            if j is None:
                # A zero diagonal block with an off-diagonal yields a pivot by congruence.
                jk=next(((j,k) for j in range(i,n) for k in range(j+1,n) if M[j][k]),None)
                if jk is None: break
                j,k=jk
                for l in range(i,n): M[j][l]+=M[k][l]
                for l in range(i,n): M[l][j]+=M[l][k]
            if j!=i:
                M[i],M[j]=M[j],M[i]
                for row in M: row[i],row[j]=row[j],row[i]
        p=M[i][i]
        count+=p<0
        for j in range(i+1,n):
            if not M[j][i]: continue
            factor=M[j][i]/p
            for k in range(j,n):
                M[j][k]-=factor*M[i][k]
                M[k][j]=M[j][k]
    return count

def counts(M,N,t,E, upper_count):
    G,K,W,U=M
    n=len(G)
    j,k=(N+1)//2,(N+2)//2
    D=3*(j*(j+2)+k*(k+2))-2*t
    assert E<D
    err=(2*t)**2/(D-E) if upper_count else F(0)
    return nnegative([[K[i][j]-t*W[i][j]-E*G[i][j]-err*U[i][j] for j in range(n)] for i in range(n)])

def enclosure(M,N,t,j,steps=20):
    def bis(which):
        l,h=F(-2*t-1),F(18)
        assert counts(M,N,t,l,which)<=j and counts(M,N,t,h,which)>j
        for _ in range(steps):
            m=(l+h)/2
            if counts(M,N,t,m,which)>j: h=m
            else: l=m
        return l if which else h
    l,h=bis(True),bis(False)
    assert l<h
    return l,h

def scaled(interval,scale=10**6):
    l,h=interval
    return (l.numerator*scale//l.denominator, -((-h.numerator*scale)//h.denominator))

if __name__=='__main__':
    N=5
    matrices=[setting(N, parity) for parity in (1,-1)]
    expected={
        F(3,4):((-23444,-23423),(11989624,11989645),(11992967,11992988),(12013048,12013088)),
        F(3):((-371583,-371558),(11836259,11836284),(11887448,11887473),(12207818,12207866)),
        F(4):((-655970,-655943),(11711863,11711890),(11799874,11799901),(12367807,12367859)),
    }
    for t in expected:
        E0=enclosure(matrices[0],N,t,0)
        even=enclosure(matrices[0],N,t,1)
        odd=enclosure(matrices[1],N,t,0)
        assert even[1]<odd[0]
        # Ground from positivity is even; all higher are interlaced among the two sectors.
        first=(min(even[0],odd[0]), min(even[1],odd[1]))
        gap=(first[0]-E0[1],first[1]-E0[0])
        assert tuple(map(scaled,(E0,even,odd,gap)))==expected[t]
        print(f"t={t}, N={N}: scaled 1e-6 E0 {scaled(E0)}, even1 {scaled(even)}, odd0 {scaled(odd)}, E1 {scaled(first)}, gap {scaled(gap)}",flush=True)
    # Independently rerun a different cutoff with a finer, predeclared mesh.
    N=6
    matrices=[setting(N, parity) for parity in (1,-1)]
    expected_refinement={
        F(3):((-37155866,-37155856),(1183628191,1183628201),(1188745976,1188745986),(1220784047,1220784067)),
        F(4):((-65595605,-65595594),(1171188001,1171188012),(1179987480,1179987491),(1236783595,1236783616)),
    }
    for t, targets in expected_refinement.items():
        E0=enclosure(matrices[0],N,t,0,28)
        first=enclosure(matrices[0],N,t,1,28)
        odd=enclosure(matrices[1],N,t,0,28)
        assert first[1]<odd[0]
        gap=(first[0]-E0[1],first[1]-E0[0])
        measured=tuple(scaled(interval,10**8) for interval in (E0,first,odd,gap))
        assert measured==targets
        print(f"t={t}, N={N}: scaled 1e-8 E0 {measured[0]}, E1 {measured[1]}, odd0 {measured[2]}, gap {measured[3]}",flush=True)
