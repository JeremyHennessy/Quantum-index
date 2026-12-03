# Local filled-seam score certificates and a spectator obstruction to global support smallness

December 3, 2026. Track A / C,D1. Base `db8b1096b0301689de4cd3b4005216f7ae929efb`. This refines the [two-copy connected loop certificate](2026-12-03-full-seam-two-copy-connected-loop-certificate.md) and reconciles its measure with the [one-copy high-label tail](2026-12-03-full-planar-seam-gauge-convolution-tail.md). It also falsifies the inference that small absolute support degree implies small physical connected covariance. All identities apply at a finite regulator under the previous mirrored, wholly internal signed-source assumptions; the primary counterexample is a finite-group comparator, not the Wilson continuum theory. No scientific priority claim.

## 1. Bounded local scores in the original filled law

Retain both identical interacting half laws, the full planar seam and the original period. In the notation of the preceding notes let h and a be the Haar boundary density and the signed source density, K_b the gauge-projected central convolution with coupling b_e per seam edge. Fix the original b_e=beta>=1 and define Z=<h,K_beta h>, m=<a,K_beta h>/Z, s=a-mh and C=<s,K_beta s>/Z. The actual signed source F and its physical normalization are held fixed under auxiliary differentiation.

Write W_e=Re U_e for the original crossing plaquette scalar and f_b(U)=exp(b Re U)/integral exp(b Re V)dV. The normalized local logarithmic derivative is

    S_e = W_e - kappa_1(beta),    |S_e|<=2.

For any finite set J of DISTINCT seam edges, differentiation of their normalized density factors gives exactly

    R_J = E_full[(F_L-m)(F_R-m) product_(e in J) S_e]
        = Z^(-1) <s, (partial_J K_b)|_beta s>.

The mean m and denominator Z on this line are fixed at the original law. All expectation values are in the original full Wilson law. No seam is actually deleted, no inverse Boltzmann weight is present, and no cutoff-uniform raw source bound has been presumed.

Let the real joint-label basis be indexed by i, with original eigenvalues w_i=product_e kappa_(n_e(i))(beta). Set r_n=partial_beta log kappa_n(beta). The Bessel differential inequality already derived in the [midpoint action module](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), summed over the consecutive ratios, gives

    r_0=0,
    r_n >= sum_(nu=1)^n (2nu+1)/[beta(2beta+2nu+1)]
         >= d_beta := 3/[beta(2beta+3)] >0       (n>=1).

Consequently

    R_J = sum_i (w_i s_i^2/Z) product_(e in J) r_(n_e(i)) >= 0,
    sum_(i: n_e(i)>0 for all e in J) w_i s_i^2/Z
         <= d_beta^(-|J|) R_J.

This is a positive spectral weight certificate even for signed F. It is not pointwise positivity of the observable. At a fixed finite regulator the derivatives under the integrals are justified by compactness. Each differentiated single-edge convolution multiplier is bounded in absolute value by the Haar L1 norm of the differentiated normalized kernel (at most 2); this also justifies the spectral derivative and finite distinct-edge product by dominated convergence of the square-summable boundary coefficients. The factor d_beta^(-4) grows as beta^8, not exponentially in the total seam area, for a four-edge test. An actual bound on the signed correlation R_J is still necessary.

## 2. Exact two-copy local loop certificate

Keep the original denominator Z^2 fixed in

    G(b) = (<h,K_b h><a,K_b a> - <a,K_b h>^2)/Z^2.

Its exterior-square expansion is

    G(b)=Z^(-2) sum_(i<j) w_i(b)w_j(b)(h_i a_j-h_j a_i)^2.

At beta, denote the nonnegative pair coefficients by W_ij. Then G(beta)=C and, for distinct edges,

    D_J := partial_J G(beta)
         = sum_(i<j) W_ij product_(e in J)
                  [r_(n_e(i))+r_(n_e(j))] >= 0.

For two independent samples X_1,X_2 from the genuine original fully filled law, write Delta F_L=F_L(X_1)-F_L(X_2) and similarly Delta F_R. The exact original-law identity is

    D_J = (1/2) E_full^tensor2[
       Delta F_L Delta F_R product_(e in J)(S_e(X_1)+S_e(X_2))].

This is a local score product, bounded in absolute value by 4^|J| times the signed-source difference product. It follows by differentiating the two-copy density identity with fixed Z; distinct edge differentiation is essential because repeating one edge would differentiate its score too. Spectral differentiation is justified by the same L1 bounds (a two-copy single-edge derivative multiplier is bounded by 4), and the square-summable exterior-square coefficients.

For a specified simple four-cycle gamma, the previous coefficient b_(gamma,4) consists of the pairs with one constant basis vector and one character supported on exactly gamma. In every such pair all four selected edges are nontrivial. Thus

    0 <= b_(gamma,4) <= d_beta^(-4) D_gamma.

More generally the total pair weight for which the UNION of the two supports covers a chosen J is at most d_beta^(-|J|) D_J. Summing the four-cycle inequality gives an upper certificate for the previous b_4. The local score test may also include much larger supports and spectator background, so this is not an equality or an automatic smallness estimate. It avoids deleting the complement of gamma or invoking an extensive likelihood ratio.

## 3. Exact source/background separation and high-label reconciliation

Define unit u=K_beta^(1/2)h/sqrt(Z) and v=K_beta^(1/2)s/sqrt(Z). Then <u,v>=0 and ||v||^2=C. The two-copy coefficients are exactly |u_i v_j-u_j v_i|^2. For any diagonal joint-label projection Q (or an invariant subspace projection diagonalized within the joint eigenbasis), put p=||Qu||^2 and q=||Qv||^2. The exact identities are

    W_both_Q = p q - |<Qu,Qv>|^2,
    W_occupation_Q = q + C p,
    W_at_least_one_Q = q + C p - W_both_Q.

The middle line counts a pair twice when both indices lie in Q. In particular

    (q+C p)/2 <= W_at_least_one_Q <= q+C p.

These follow by expanding the wedge of two orthogonal vectors; no assumption of independence of their labels is made.

Take Q to be the high-label event of the prior filled-seam tail comparison, with comparison factor epsilon, and Q_abs=E_full |(F_L-m)(F_R-m)|. Its proof applied to s gives q<=epsilon Q_abs, and the very same quadratic comparison applied to h gives p<=epsilon (the absolute budget for the constant source is one). Hence

    W_at_least_one_Q <= epsilon(Q_abs+C) <= 2 epsilon Q_abs.

This prices the two-copy high-label event in the ORIGINAL normalization. It supplies the missing bridge between the preceding two distinct positive decompositions; neither of them is identified with a physical temporal energy measure.

For one local edge let

    P_e=E_full S_e >=0,  R_e=E_full[(F_L-m)(F_R-m) S_e]>=0.

The positive multipliers show both inequalities. Here P_e is the background response, not a physically connected source response. Direct differentiation of the actual coupled normalized covariance C(b) with its moving physical mean gives

    partial_e C(b)|_beta = R_e - C P_e,
    partial_e G(b)|_beta = R_e + C P_e.

Thus D_e contains the source response AND the positive background response. Dropping either term, or declaring the actual normalized covariance derivative nonnegative, is not justified. These equalities preserve the true means and normalization without differentiating the native source itself.

## 4. Decisive falsification: global support smallness can be entirely a spectator effect

Use a disjoint product of one active four-cycle and N independent spectator four-cycles with group Z2. The gauge-invariant Haar coordinates of each cycle are its holonomy spin x in {-1,1}. Each reflected convolution is a strictly positive two-state kernel 1+l x y with 0<l<1; on a four-cycle this can be realized by a product of four positive single-edge character multipliers with product l. On the active loop take Haar half density one and source F=x. On each spectator loop take half density 1+t x with 0<t<1. All halves are mirror matched; the spectator source is constant one. This is an exact compact finite-group convolution comparator, not an assertion about actual independent microscopic Wilson boundary loops.

The filled spectator factor per loop is 1+l t^2; its true joint law is normalized separately and it cannot change the active connected covariance C=l. At the soft-deletion parameter z of the preceding report, the active Gram determinant is l z^4 and the spectator normalization per loop is 1+l t^2 z^4. Consequently, using the original filled denominator,

    G_N(z) = l z^4 [(1+l t^2 z^4)/(1+l t^2)]^(2N),
    G_N(1)=l,
    b_4(N)=l(1+l t^2)^(-2N).

Hence b_4 tends to zero exponentially in N with an unchanged connected signal. With l=t=1/2 the actual covariance stays 1/2 at every N; b_4(100) is approximately 2.9408e-11. More generally, for every fixed finite total-degree cutoff, its summed coefficient weight tends to zero: its numerator grows at most polynomially in N, while its denominator is exponential. The two-copy polynomial is mathematically correct, but interpreting low global support smallness as physical progress without controlling the rest of its measure is invalid.

Local derivatives avoid the extensive deletion penalty but retain a positive spectator background in G. For a spectator four-cycle, let d=l t^2. The four distinct local edge multiplier derivatives at the original value yield

    partial_gamma G = l(2d+16d^2)/(1+d)^2 >0,

while every derivative of the normalized covariance with respect to spectator-only couplings is zero. In the original SU(2) score version the weights r_n replace the multiplier counts, and the background issue persists algebraically. This motivates a source-local comparison that pays background separately; subtracting it loses positivity.

That loss is real. Consider two disjoint Z2 cycle coordinates, in order (-1,-1),(-1,+1),(+1,-1),(+1,+1). Half density h=(4/7)(1,1,1,4), source F=(-1,0,-1,0); joint convolution multipliers in character order 1,x,y,xy are (1,1/2,1/3,1/6). Vary the first cycle multiplier by a scalar q near one (all factors stay positive). Exact calculation gives

    C=124/2523,   R=108/24389,   P=3/29,
    partial_q C(1)=R-C P=-16/24389 <0.

A finite change q=101/100 also decreases C, verified with exact rational arithmetic. Thus positivity of the unnormalized Gram spectral response cannot be imported into normalized connected response. This is a counterexample to the abstract inference, not to a Wilson-specific inequality that may use additional dynamics.

## 5. Executed verification

The following Python 3 standard-library fixture was actually executed locally, using exact rational arithmetic. The finite Z2 graph model uses edge multipliers rather than Bessel coupling derivatives; it verifies the algebra, signs, pair occupation, local product rule and normalization independently of the SU(2) analytic calculation. The SU(2) derivative lower bound is analytic, based on the prior Bessel inequality.

```python
from fractions import Fraction as Q
from itertools import product, combinations
from math import prod
from collections import Counter

def masks_for(V,E):
    return [m for m in range(1<<len(E)) if all(sum((m>>i)&1 for i,(u,v) in enumerate(E) if j in (u,v))%2==0 for j in range(V))]
def chi(x,m): return prod(x[i] for i in range(len(x)) if m>>i&1)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
counts=Counter()
for V,E in [(4,[(0,1),(1,2),(2,3),(3,0)]),(6,[(0,1),(1,2),(2,3),(3,0),(1,4),(4,5),(5,2)]),(8,[(0,1),(1,2),(2,3),(3,0),(4,5),(5,6),(6,7),(7,4)])]:
    ms=masks_for(V,E); D=len(ms)
    sig=sorted(set(tuple(chi(x,m) for m in ms) for x in product((-1,1),repeat=len(E))))
    assert len(sig)==D
    for seed in range(12):
        raw=[Q(1+(3*i+7*seed+i*seed)%13) for i in range(D)]
        h=[D*r/sum(raw) for r in raw]
        F=[Q(((i+2)*(seed+1)+i*i*3)%19-9,7) for i in range(D)]
        hv=[sum(h[x]*sig[x][i] for x in range(D))/D for i in range(D)]
        av=[sum(h[x]*F[x]*sig[x][i] for x in range(D))/D for i in range(D)]
        lam=[Q(1+(seed+2*e)%4,6) for e in range(len(E))]
        w=[prod(lam[e] for e in range(len(E)) if m>>e&1) for m in ms]
        Z=sum(wi*hi*hi for wi,hi in zip(w,hv))
        M=sum(wi*hi*ai for wi,hi,ai in zip(w,hv,av))
        mean=M/Z; s=[ai-mean*hi for ai,hi in zip(av,hv)]
        cv=sum(wi*si*si for wi,si in zip(w,s))/Z
        coeff={(i,j):w[i]*w[j]*(hv[i]*av[j]-hv[j]*av[i])**2/Z**2 for i,j in combinations(range(D),2)}
        assert sum(coeff.values())==cv
        for mask in range(1<<D):
            p=[i for i in range(D) if mask>>i&1]; q=[i for i in range(D) if not mask>>i&1]
            pu=sum(w[i]*hv[i]**2 for i in p)/Z
            pv=sum(w[i]*s[i]**2 for i in p)/Z
            pinner=sum(w[i]*hv[i]*s[i] for i in p)/Z
            qq=sum(val for (i,j),val in coeff.items() if i in p and j in p)
            occ=sum(val*((i in p)+(j in p)) for (i,j),val in coeff.items())
            hi=sum(val for (i,j),val in coeff.items() if i in p or j in p)
            assert qq==pu*pv-pinner**2
            assert occ==pv+cv*pu and hi==occ-qq
            assert occ/2<=hi<=occ
            counts['exterior-square occupation and tail']+=1
        def kder(x,y,S):
            return sum(w[i]*sig[x][i]*sig[y][i] for i,m in enumerate(ms) if all(m>>e&1 for e in S))
        K=[[kder(x,y,()) for y in range(D)] for x in range(D)]
        assert all(v>0 for row in K for v in row)
        for e in range(len(E)):
            Kp=[[kder(x,y,(e,)) for y in range(D)] for x in range(D)]
            d=sum(h[x]*h[y]*(F[x]-mean)*(F[y]-mean)*Kp[x][y] for x,y in product(range(D),repeat=2))/(D**2*Z)
            vac=sum(h[x]*h[y]*Kp[x][y] for x,y in product(range(D),repeat=2))/(D**2*Z)
            occupied=sum(w[i]*s[i]**2 for i,m in enumerate(ms) if m>>e&1)/Z
            background=sum(w[i]*hv[i]**2 for i,m in enumerate(ms) if m>>e&1)/Z
            moment=sum(c*((ms[i]>>e&1)+(ms[j]>>e&1)) for (i,j),c in coeff.items())
            assert d==occupied>=0 and vac==background>=0 and moment==d+cv*vac
            counts['single-edge same-law source and vacuum scores']+=1
        for cycle in [m for m in ms if m.bit_count()==4]:
            S=[e for e in range(len(E)) if cycle>>e&1]
            parts=[]
            for bit in range(1<<len(S)):
                I=tuple(e for j,e in enumerate(S) if bit>>j&1)
                J=tuple(e for e in S if e not in I)
                parts.append(([[kder(x,y,I) for y in range(D)] for x in range(D)],[[kder(x,y,J) for y in range(D)] for x in range(D)]))
            replica=Q(0)
            for x,y,u,v in product(range(D),repeat=4):
                dprod=sum(A[x][y]*B[u][v] for A,B in parts)
                replica+=h[x]*h[y]*h[u]*h[v]*(F[x]-F[u])*(F[y]-F[v])*dprod/(2*D**4*Z**2)
            expected=sum(c*prod((ms[i]>>e&1)+(ms[j]>>e&1) for e in S) for (i,j),c in coeff.items())
            idx=ms.index(cycle); b4=coeff.get((0,idx),Q(0))
            assert replica==expected>=b4>=0
            counts['local four-edge replica derivatives']+=1
for l,t in product([Q(1,4),Q(1,2),Q(3,4)],[Q(1,4),Q(1,2),Q(3,4)]):
    for N in range(21):
        Zs=(1+l*t*t)**N
        b4=l/Zs**2
        assert b4>0 and b4<=l
        d_s=l*t*t
        local_sp=l*(2*d_s+16*d_s*d_s)/(1+d_s)**2
        direct=Q(0)
        for i,j in product([0,1],repeat=2):
            direct+=l*d_s**(i+j)*(i+j)**4/(1+d_s)**2
        assert local_sp==direct
        counts['spectator masking and local-score obstruction']+=1
for k,v in counts.items():print(k+':',v)
print('total:',sum(counts.values()))
l=Q(1,2);t=Q(1,2)
for N in [0,10,20,50,100]:print('spectators',N,'full covariance',str(l),'global b4',float(l/(1+l*t*t)**(2*N)))
X=list(product((-1,1),repeat=2)); masks=[(0,0),(1,0),(0,1),(1,1)]
phi=[[x**m*y**n for m,n in masks] for x,y in X]
h=[Q(4*r,7) for r in (1,1,1,4)]; F=[-1,0,-1,0]
hv=[sum(h[j]*phi[j][i] for j in range(4))/4 for i in range(4)]
av=[sum(h[j]*F[j]*phi[j][i] for j in range(4))/4 for i in range(4)]
w=[Q(1),Q(1,2),Q(1,3),Q(1,6)]
Z=sum(w[i]*hv[i]**2 for i in range(4)); mean=sum(w[i]*hv[i]*av[i] for i in range(4))/Z
s=[av[i]-mean*hv[i] for i in range(4)]; C=sum(w[i]*s[i]**2 for i in range(4))/Z
R=sum(w[i]*s[i]**2 for i in [1,3])/Z; P=sum(w[i]*hv[i]**2 for i in [1,3])/Z
assert (C,R,P,R-C*P)==(Q(124,2523),Q(108,24389),Q(3,29),Q(-16,24389))
def cov(t):
    u=[w[i]*t if i in (1,3) else w[i] for i in range(4)]
    z=sum(u[i]*hv[i]**2 for i in range(4)); m=sum(u[i]*hv[i]*av[i] for i in range(4))/z
    return sum(u[i]*av[i]**2 for i in range(4))/z-(m/z)**2
assert cov(Q(101,100))<cov(Q(1))==C
print('normalized covariance counterexample:',R-C*P,'; finite increase also decreases covariance')
print('total including normalized covariance counterexample:',sum(counts.values())+1)
```

Executed output:

    exterior-square occupation and tail: 432
    single-edge same-law source and vacuum scores: 228
    local four-edge replica derivatives: 60
    spectator masking and local-score obstruction: 189
    total: 909
    spectators 0 full covariance 1/2 global b4 0.5
    spectators 10 full covariance 1/2 global b4 0.04741541492852852
    spectators 20 full covariance 1/2 global b4 0.004496443145689051
    spectators 50 full covariance 1/2 global b4 3.834579618633005e-06
    spectators 100 full covariance 1/2 global b4 2.940800170327128e-11
    normalized covariance counterexample: -16/24389 ; finite increase also decreases covariance
    total including normalized covariance counterexample: 910

The reported counts are finite algebra test cases, not independent mathematical referees or continuum calculations.

## Disposition and next research decision

The local score certificates remove the need for extensive deletion reweighting for an upper test on a fixed loop. The exact exterior-square occupation identity extends the earlier one-copy high-label control to the connected two-copy measure. The spectator example rules out interpreting small fixed-degree global support as infrared decay; the normalized-response example rules out assuming that background subtraction maintains positivity.

Do not invest further in optimizing global b_4 extraction alone. The next decisive question is whether a genuinely source-local bound on the signed local responses or a conditional regression that cancels spectator contributions can be proved with actual fixed physical separation and ordered limits. Such a mechanism must bound the retained neutral contribution, not merely redistribute coefficient weights to large support. Neither C nor D1 is closed. The frozen manuscript, approved production, authoritative register, existing research receipt and scheduler are preserved; this additive note awaits independent review. No Phase 15, publication, outreach or mass-gap claim.
