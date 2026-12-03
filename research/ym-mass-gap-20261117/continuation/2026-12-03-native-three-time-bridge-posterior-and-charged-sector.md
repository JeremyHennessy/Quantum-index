# Source-local bridge posterior criterion for the three-time test, with charged-sector enclosure

December 3, 2026. Track A / C,D1. Additive derivation from `8221e007ffb356db10866171b6081eb97dbcbf37`, reconciled with concurrent research head `1cc65553bec348488b0f98a7816a3df626329ab4`. This uses the [original-period three-time certificate](2026-12-03-native-positive-three-time-bohr-shell-certificate.md) and the new [zero-activation charged interface estimate](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md). It does not alter the latter's receipt or promote a mass-gap result.

## 1. Exact actual-half bridge norm

Take the real symmetric positive compact Wilson transfer A, vacuum-normalized on the fixed finite gauge-invariant regulator. Its positive integral kernel can be represented on slice coordinates with Haar integration and the true gauge averaging; compress to physical support when taking traces. Use the complete real signed source kernel B of d steps, including its unchanged physical normalization. For integers r,s,l>=1 define L=r+s+l+d, N=2L, K=A^L, Z=Tr A^N=||K||_HS^2. Write C(g)=Tr(A^g B A^(N-2d-g) B*)/Z. Exact multiplication and cyclicity give

    W = A^(r+l) B A^s - A^r B A^(s+l)
    D = C(2r+2l) - 2 C(2r+l) + C(2r) = ||W||_HS^2/Z >= 0.

This is the actual original-period three-time test with tau=a(2r-l), t=a*l when 2r>l and s>=r; all its gaps are positive. No change in disconnected periodic centering affects it.

Let rho(dx dy)=K(x,y)^2 dx dy/Z be the actual antipodal cut-pair law. For inner source endpoints u,v, write Kd=A^d and m(u,v)=B(u,v)/Kd(u,v), the signed conditional source mean. Positivity of the blank kernel makes this well defined almost everywhere. The conditional inner-endpoint laws in the early and late placements on the same genuine half path are respectively

    p_e(u,v|x,y)=A^r(x,u) Kd(u,v) A^(s+l)(v,y)/K(x,y),
    p_l(u,v|x,y)=A^(r+l)(x,u) Kd(u,v) A^s(v,y)/K(x,y).

Their normalization follows by the semigroup product. Both have the same unconditional inner marginal Kd(u,v) A^(N-d)(v,u)/Z by the genuine periodic trace. Consequently

    W(x,y)/K(x,y) = E_(p_l)m - E_(p_e)m,
    D = E_rho |E_(p_l)m - E_(p_e)m|^2.

This exact identity is for conditional means of the complete signed source, not a pointwise bound on a bare plaquette. It is valid for real non-symmetric B; no thermal state projection, small global Gibbs heat or vacuum gap has been assumed. Conditional path language refers to actual Wilson blank paths and not to an invented Markov replacement of the signed packet.

## 2. Local coarse posterior bound with only separated signed residual costs

Let S=S(u,v) be any declared measurable statistic of the inner cut pair (choose gauge invariant for a physical proposal). Let p_e^S,p_l^S be its pushforward conditional laws. Choose a real bounded g(S), |g|<=R, and define the kernel B_c(u,v)=Kd(u,v)g(S(u,v)), E=B-B_c. This is kernelwise multiplication, not operator multiplication. Define

    V^2 = E_rho TV(p_e^S,p_l^S)^2,
    e_e = ||A^r E A^(s+l)||_HS/sqrt(Z),
    e_l = ||A^(r+l) E A^s||_HS/sqrt(Z).

The identity in section 1, the TV dual bound for g, and the triangle inequality in the same cut L2 space prove the exact sufficient bound

    sqrt(D) <= 2 R V + e_e + e_l.

A sharper residual replaces e_e+e_l by the normalized HS norm of the difference of those two residual kernels. There is no assumption that the full cut channels have small TV: the bounded coarse statistic alone is compared. The residual errors are measured by genuine separated reflected tests on the original period, not an unqualified coincident source L2 norm. They must be independently bounded for any proposed coarse statistic; the original signed source budget alone does not make them small. One can allow R, S and g to depend on the physical shell, but all such dependence must be priced.

For example choose g to be m clipped to [-R,R] and S=m. The signed tail residual is B - Kd clip_R(m); no raw source sup norm is needed for the formulation. Bounds on the conditional tail kernels are still necessary, and replacing their absolute values by a bare pointwise bound can destroy the physical normalization. The clipping threshold is not claimed cutoff uniform.

For the dyadic times t_j from the preceding certificate, a sufficient condition on eligible late ordered pages is 2 R_j V_j+e_e,j+e_l,j <= t_j^(-7/2) b_j for a square-summable sequence b_j, together with the previously specified vacuum-limit and spectral-identification hypotheses. This is a precise source-weighted target in the positive Wilson path measure; it is not an established interacting rate.

## 3. Exact spectator invariance and the new zero-seam bound

For an exact independent spectator transfer A_R and internal source B_L tensor A_R^d, the two padded signed kernels, their difference, and K factor with the same spectator A_R^L. The squared HS factor is Z_R, which cancels from Z=Z_L Z_R. The posterior marginal of a statistic on the left alone is unchanged after integrating the spectator paths; the coarse and residual bounds in section 2 are exactly unchanged if B_c uses the same left-only statistic. This is the useful property even when the full posterior or total Gibbs occupation of the spectator is not controlled. It is not a factorization claim at nonzero magnetic activation.

The new interface report proves, on the genuine zero-magnetic-activation Wilson seam with an internal left packet, a trivial-crossing weight 1-pi and charged weight pi<=1-exp(-M_cross epsilon), preserving each crossing Peter-Weyl label in B. Thus D=(1-pi)D_L+D_ch exactly, D_ch>=0, with the unchanged left-only original-period test D_L; the right spectator cancels in the trivial crossing sector. All quantities remain original-period normalized.

For the three-time placements assume s>=r and tau=a(2r-l)>0. The previous exact mirror formula bounds D by the sum of its positive-frequency and reversed-orientation tests with multiplier K(x)=exp(-x)(1-exp(-x))^2, x>0. Its exact maximum is 4/27 (put y=exp(-x), maximize y(1-y)^2). The reverse multiplier exp(-2a(s-r)omega) is at most one. Both charges stay inside their own sector. Apply the [same-period both-endpoint Schatten estimate](2026-12-03-native-higher-schatten-arcs.md) at the reference gap tau and original remaining gap, with a qualified common padded q for B and B*, fixed p>=2, alpha=1-1/p. Then

    0 <= D_ch <= (8/27) q^2 pi^alpha,
    0 <= (1-pi)D_L <= (8/27) q^2 (1-pi)^alpha.

The original-period signed budget and charge restriction are unchanged. Subtracting D_L, the two errors have opposite signs, so

    |D-D_L| <= (8/27) q^2 max(pi^alpha, pi(1-pi)^(-1/p)).
    If pi<=1/2: |D-D_L| <= (8/27) q^2 pi^alpha.

This is a direct positive three-time estimate, not three separate unfiltered-error estimates with a signed triangle loss. At fixed eligible physical period and beta=O(log(1/a)), the interface report's bound makes this charged correction superpolynomial in a on its declared surface-size regime, provided the qualified q remains bounded. It does not buy a uniform infinite dyadic sum or the left source's thermal convergence. At full seam activation B need not preserve the crossing labels and the factorization argument cannot be imported.

## 4. Reproducible exact finite checks

The previous report's exact rational script was rerun locally: 324/324 passed. The following Python 3 standard-library script was run locally for this note. It verifies the bridge, cut marginal, coarse-posterior and residual identities on positive definite real symmetric entrywise positive matrices, with genuinely nonsymmetric signed sources, and exact independent-spectator cancellation. The last loop checks the zero-seam sector inequality at p=2 by squaring rational expressions. These are finite algebra fixtures, not Monte Carlo or a full Wilson evaluation.

```python
from fractions import Fraction as F
from itertools import product

def mat(n, f): return [[F(f(i,j)) for j in range(n)] for i in range(n)]
def mul(A,B): return mat(len(A),lambda i,j:sum(A[i][k]*B[k][j] for k in range(len(A))))
def power(A,k):
    X=mat(len(A),lambda i,j:int(i==j))
    for _ in range(k): X=mul(X,A)
    return X
def sub(A,B): return mat(len(A),lambda i,j:A[i][j]-B[i][j])
def hs(A): return sum(x*x for row in A for x in row)
def inner(A,B): return sum(a*b for ra,rb in zip(A,B) for a,b in zip(ra,rb))
def kron(A,B):
    m=len(B)
    return mat(len(A)*m,lambda i,j:A[i//m][j//m]*B[i%m][j%m])
def fixture(seed):
    n=3; v=[1+((seed+i*2)%5) for i in range(n)]
    A=mat(n,lambda i,j:F(v[i]*v[j],60)+F((i+1)*(1+(seed%3)),20)*int(i==j))
    B=mat(n,lambda i,j:F(((i+2)*(j+seed+1)+3*i)%11-5,9))
    return A,B

def test(A,B,r,s,t,d,stat,g):
    n=len(A); L=r+s+t+d; N=2*L
    P={k:power(A,k) for k in {r,s,r+t,s+t,d,L,N,2*r,2*r+t,2*r+2*t,2*s,2*s+t,2*s+2*t,N-d}}
    Z=sum(P[N][i][i] for i in range(n)); K=P[L]; Kd=P[d]
    assert hs(K)==Z
    early=mul(mul(P[r],B),P[s+t]); late=mul(mul(P[r+t],B),P[s]); W=sub(late,early)
    D=hs(W)/Z
    def C(gap):
        return inner(mul(mul(power(A,gap),B),power(A,N-2*d-gap)),B)/Z
    assert D==C(2*r+2*t)-2*C(2*r+t)+C(2*r)
    Bc=mat(n,lambda u,v:Kd[u][v]*g(stat(u,v)))
    R=max(abs(g(stat(u,v))) for u in range(n) for v in range(n))
    E=sub(B,Bc)
    ec=mul(mul(P[r],Bc),P[s+t]); lc=mul(mul(P[r+t],Bc),P[s]); Wc=sub(lc,ec)
    ee=mul(mul(P[r],E),P[s+t]); le=mul(mul(P[r+t],E),P[s])
    Dc=hs(Wc)/Z; Tv2=F(0); whole=F(0); margE=mat(n,lambda i,j:0); margL=mat(n,lambda i,j:0)
    for x,y in product(range(n),repeat=2):
        outer=K[x][y]**2/Z
        pe={(u,v):P[r][x][u]*Kd[u][v]*P[s+t][v][y]/K[x][y] for u,v in product(range(n),repeat=2)}
        pl={(u,v):P[r+t][x][u]*Kd[u][v]*P[s][v][y]/K[x][y] for u,v in product(range(n),repeat=2)}
        assert sum(pe.values())==sum(pl.values())==1
        a={}; b={}
        for (u,v),prob in pe.items():
            h=stat(u,v);a[h]=a.get(h,0)+prob;b[h]=b.get(h,0)+pl[u,v]
            margE[u][v]+=outer*prob;margL[u][v]+=outer*pl[u,v]
        m=lambda u,v:B[u][v]/Kd[u][v]
        delta=sum((pl[u,v]-pe[u,v])*m(u,v) for u,v in pe)
        assert delta==W[x][y]/K[x][y]
        whole+=outer*delta**2
        tv=sum(abs(a[h]-b[h]) for h in a)/2;Tv2+=outer*tv**2
        delta_c=sum((b[h]-a[h])*g(h) for h in a)
        assert delta_c==Wc[x][y]/K[x][y]
        assert abs(delta_c)<=2*R*tv
    assert D==whole and Dc<=4*R**2*Tv2
    for u,v in product(range(n),repeat=2):
        assert margE[u][v]==margL[u][v]==Kd[u][v]*P[N-d][v][u]/Z
    assert W==mat(n,lambda i,j:Wc[i][j]+le[i][j]-ee[i][j])
    for X,Y in [(Wc,le),(Wc,ee),(le,ee)]: assert inner(X,Y)**2<=hs(X)*hs(Y)
    return D,Tv2,Dc,hs(ee)/Z,hs(le)/Z

count=0
for seed,r,s,t,d in product(range(6),[1,2],[1,3],[1,2],[1,2]):
    A,B=fixture(seed)
    test(A,B,r,s,t,d,lambda u,v:(u+2*v)%3,lambda k:F(k-1,2));count+=1
print('exact bridge and coarse-statistic cases:',count)
S=[[F(3,4),F(1,4)],[F(1,4),F(3,4)]]
count=0
for seed,d in product(range(3),[1,2]):
    A,B=fixture(seed)
    g=lambda k:F(k-1,2)
    base=test(A,B,1,2,1,d,lambda u,v:(u+2*v)%3,g)
    pair=test(kron(A,S),kron(B,power(S,d)),1,2,1,d,lambda u,v:(u//2+2*(v//2))%3,g)
    assert pair==base;count+=1
print('exact spectator cancellation cases:',count)

n=4
def tr4(W):
    return sum(sum(W[k][i]*W[k][j] for k in range(n))**2 for i in range(n) for j in range(n))
count=0
for seed,r,s,t in product(range(12),[1,2,3],[1,2,3,4],[1,2,3]):
    d=2; L=r+s+t+d; N=2*L; tau=2*r-t
    if s<r or tau<=0 or N%4 or N<4*d: continue
    lam=(F(1),F(3,4),F(4+seed%3,8),F(1+seed%3,7))
    B=mat(n,lambda i,j: F(((i+2)*(j+seed+1)+3*i)%11-5,9) if i//2==j//2 else 0)
    Z=sum(x**N for x in lam); Zn=sum(x**N for x in lam[:2]);pi=1-Zn/Z
    assert 0<pi<=F(1,2)
    pad=N//4-d
    Q4=max(tr4(mat(n,lambda i,j: B[i][j]*lam[k(i,j)]**pad))/Z for k in [lambda i,j:i,lambda i,j:j])
    def block(lo,hi):
        return sum((lam[i]**(r+t)*lam[j]**s-lam[i]**r*lam[j]**(s+t))**2 * B[i][j]**2 for i in range(lo,hi) for j in range(lo,hi))/Z
    neutral=block(0,2);charged=block(2,4); D=neutral+charged; D0=neutral/(1-pi)
    C=F(8,27)
    assert charged**2<=C*C*Q4*pi
    assert neutral**2<=C*C*Q4*(1-pi)
    assert (D-D0)**2<=C*C*Q4*pi
    count+=1
print('exact sector curvature checks:',count)
```

Observed output:

    exact bridge and coarse-statistic cases: 96
    exact spectator cancellation cases: 6
    exact sector curvature checks: 108

## Disposition and next test

Exact original-period bridge reformulation; sufficient coarse source-local bound; direct improvement of the charged correction at zero activation. No independent referee has examined this note yet. Classical conditional expectation, TV duality and spectral calculus are used; no novelty claim. The fixtures do not establish the needed smallness. The decisive question is whether a genuinely local coarse inner-cut statistic and its signed residual can be controlled through the actual neutral returns at nonzero magnetic seam activation. In particular, neither an unweighted full-cut TV bound, weak seam activation, nor the charged correction alone supplies the infrared envelope. Preserve the concurrent writer's proof register, receipt, frozen manuscript and production unchanged; request internal mathematical review before any promotion.
