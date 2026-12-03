# Continuously activated planar Wilson seam: exact gauge convolution and source-weighted representation tail

December 3, 2026 UTC. Track A / C,D1. Base `66cd15f40703b985d3a6ca620da726b32fad73e4`. This uses the classical positive-character Wilson link-reflection construction (Osterwalder–Seiler, [Annals of Physics 110 (1978), 440–471](https://doi.org/10.1016/0003-4916(78)90039-8)) and the existing [Bessel differential inequality](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md). No priority claim for gauge projection, reflection positivity or the spin-network diagonalization. The additional calculation is a same-law source-weighted representation-tail bound for the entire filled interface. It replaces the restricted [two-slice construction](2026-12-03-full-strength-two-slice-neutral-characters.md) by an exact finite-regulator boundary-history construction. No continuum estimate or mass-gap proof.

## 1. Exact filled interface on a spacetime boundary graph

Partition the actual four-dimensional Wilson lattice into two halves along one spatial axis. Use a nonaliasing matched planar cut (include both disjoint seams of a periodic split, with half widths at least two). The boundary graph Gamma has one vertex per crossing link at each Euclidean spacetime boundary position; tangent edges include the two remaining spatial directions and Euclidean time. Identify left and right tangent boundary graphs with consistent orientations. Every crossing plaquette contains two crossing links and one tangent edge on each side. Let L_e,R_e be the internal tangent links, and g_v the crossing link at a boundary vertex. Its crossing plaquette mark is Re(L_e g_w R_e^{-1} g_v^{-1}) for e=(v,w). Every temporal plaquette, spatial plaquette and Haar integration is included. For the periodic geometry with two separate seams take their disjoint graph union; no other crossing faces may be omitted.

Write f_b(U)=exp[-b(1-Re U)]/z_b, z_b its probability-Haar integral. The scalar normalizers for crossing plaquettes cancel in normalized expectations. Allow arbitrary positive b_e (the homogeneous Wilson action has b_e=beta for all edges). On boundary L²(G^E,dHaar) let C_e be central convolution by f_(b_e), and P the orthogonal gauge projection for the product of vertex Haar groups. Then the exact integration over **all** crossing links is

    K_b(L,R)= integral prod_e f_(b_e)(L_e (g.R)_e^{-1}) dg,
    (g.R)_e = g_v R_e g_w^{-1},
    mathcal K_b = (tensor_e C_e) P = P (tensor_e C_e) P.

This is a pointwise strictly positive kernel and a positive self-adjoint operator. Centrality makes each C_e commute with the gauge action. Peter–Weyl gives the eigenvalue

    w_b(n)=prod_e kappa_(n_e)(b_e),
    kappa_n(b)=I_(n+1)(b)/I_1(b),

on the actual invariant subspace of every joint edge-type label n. Multiplicities and invariant tensors are retained, including arbitrary neutral intertwiners. The type-zero sector has eigenvalue one. This is the ordinary Wilson kinetic construction in a different spatial direction, with the entire original time period now part of the boundary graph. It is NOT the physical temporal Hamiltonian. It integrates the filled seam exactly rather than extrapolating a Taylor expansion or multiplying two-pulse approximations. No winding correction or crossing kinetic-sector decomposition is needed.

Let mu_L,mu_R be the independently normalized path laws containing all internal faces of each half. Their boundary marginals have densities h_L,h_R relative to the full product Haar, since the finite-regulator weights are bounded strictly positive. The true normalized joint internal history law has density K_b(L,R)/Z relative to mu_L tensor mu_R, with Z=<h_L,K_b h_R>>0. The notation Z denotes only this seam factor, not the temporal heat trace. Any gauge-invariant bounded signed source supported wholly on a half has boundary source density h_i E_i[F_i | boundary]. Conditional means are under the internal laws and inherit gauge invariance.

Let m_L,m_R be the means under the **filled** joint law. Write s_L=h_L E_L[F_L-m_L|boundary], s_R similarly. Exact integration yields

    Cov_full(F_L,F_R)=<s_L,mathcal K_b s_R>/Z.

On a reflection-matched pair of identical halves with reflected copies of the same real source (and no crossed source stencil), h_L=h_R=h, s_L=s_R=s and the covariance equals

    Z^{-1} sum_n w_b(n) ||P_n s||_2^2 >= 0.

Here P_n projects onto the invariant joint edge-type subspace in Haar L². This decomposition, including the actual filled-law centering, does not assume the side laws factorize inside each block. All results below with a single actual reflected budget use this mirrored geometry. Unequal halves require separate mirror-form budgets and cannot automatically use the same normalization comparison.

## 2. A relative, all-label tail estimate in the full Wilson law

For beta>=1 and an arbitrary subset S of m boundary graph edges, compare the original b_e=beta to b'_e=2beta on S only. This is an auxiliary operator inequality, not a change of the physical law used for normalization. For each nu>=1 the established Bessel inequality

    d/db log[I_(nu+1)(b)/I_nu(b)] >= (2nu+1)/(b(2b+2nu+1))

follows from the radial density proportional to exp(bx)(1-x²)^(nu-1/2), integration by parts and Cauchy–Schwarz, as in the linked proof module. Integrate from beta to 2beta, use b<=2beta and 2b+2nu+1<=4(beta+nu+1), and sum nu=1..n. Since beta>=1 and n>=1, this gives

    log[kappa_n(2beta)/kappa_n(beta)] >= n(n+2)/(16(beta+n)).

The n=0 ratio is one. Define L_S(n)=sum_(e in S) n_e(n_e+2)/(beta+n_e). For the spectral restriction to L_S>=q, simultaneous diagonalization of the invariant convolution gives the positive-operator inequality

    0 <= K_(L_S>=q) <= exp(-q/16) mathcal K_b'.

This prices the sum over the whole high-label subspace, not individual basis vectors. There is no rank multiplier. This operator order does NOT imply pointwise order of the high-label kernel.

The auxiliary stronger kernel itself has a pointwise relative bound. In the radial integral y=1-Re U the probability-Haar density is proportional to sqrt(y(2-y)), y in [0,2]. The substitution t=2y in z_(2beta) and sqrt(2-t/2)>=sqrt(2-t) on [0,2] prove z_(2beta)>=2^(-3/2) z_beta. Thus

    f_(2beta)(U)/f_beta(U) <= 2^(3/2),
    K_b'(L,R) <= 2^(3m/2) K_b(L,R).

Combine the positive-operator comparison in the mirrored geometry with the absolute conditional expectation of the signed source. For f=F-m_full and its mirror f', put Q_abs=E_full |f f'|, in the original normalization. Then

    0 <= Z^(-1)<s,K_(L_S>=q)s>
       <= exp[-q/16 + (3m/2) log 2] Q_abs.

Indeed the comparison quadratic is at most the integral of |s(L)s(R)| K_b'/Z; conditional Jensen bounds this by 2^(3m/2) Q_abs. All boundary integrations are actual internal ones, so no lower bound on the full Haar boundary density, no global thermal purity assumption and no artificial vacuum replacement enter. The absolute budget is essential: cancellation in the signed source does not bound Q_abs. A suitable bound on the true physically normalized source must be proved; it is not supplied here.

For one selected edge and threshold n_e>=J, the preceding bound has q=J(J+2)/(beta+J). Monotonicity follows by direct differentiation. The projection onto any high label anywhere is bounded by the sum of individual edge projections, because they commute. Consequently on the complete filled mirrored interface

    tail(n_e>=J for at least one edge)/Z
       <= |E| 2^(3/2) exp[-J(J+2)/(16(beta+J))] Q_abs,

where the numerator denotes its quadratic form on s. The all-low contribution is the exact sum over all joint labels n_e<J and invariant tensors; no claim that its evaluation is efficient. At fixed physical sides and period |E|=O(a^(-3)), beta=O(log(1/a)), choose J=ceil(C_p log(1/a)) with sufficiently large C_p. The displayed prefactor is O(a^p) for any prescribed p>0. If the actual Q_abs is polynomially bounded, increase p accordingly. This is a conditional logarithmic per-edge label cutoff on the *full* interface for the original normalized mirrored-source covariance. It is not a bound on the actual small-label contribution, on the native source if its support crosses the seam, or on physical energy.

## 3. Falsification check: the remaining sector is genuinely not contracted uniformly

For any simple cycle gamma in the boundary graph of length ell, the fundamental Wilson loop character chi_1(prod U along gamma) is an invariant Haar function of norm one and mean zero. Each of its distinct edges has type 1 and all others type zero. Its exact eigenvalue under the filled seam convolution is kappa_1(beta)^ell. Since kappa_1(beta)->1 as beta->infinity by radial concentration, a fixed elementary cycle (ell=4 in the rectangular geometry) defeats any regulator-independent contraction factor less than one on the entire Haar-neutral complement. A tree boundary has no such nontrivial invariant functions. This is an auxiliary boundary convolution control, not a demonstration that this loop survives with physical source weight or creates a massless state. The actual h and s can have quite different scaling from Haar. We must control their low-label overlaps rather than equate electric labels with energies.

## 4. Executed checks

Python 3 standard-library exact rational fixtures. Z2 and Q8 are finite-group comparators, not SU(2) numerical integration; they check graph gauge averaging, non-Abelian character contraction, filled-law centering, positive spectral tail and relative source normalization independently of the analytic SU(2) estimates.

```python
from fractions import Fraction as F
from itertools import product
from math import prod

checks=0; tails=0
for V,edges in [(3,[(0,1),(1,2),(2,0)]),(4,[(0,1),(1,2),(2,3),(3,0),(0,2)])]:
    E=len(edges); configs=list(product((-1,1),repeat=E)); gauges=list(product((-1,1),repeat=V))
    masks=[m for m in range(1<<E) if all(sum((m>>i)&1 for i,(v,w) in enumerate(edges) if x in (v,w))%2==0 for x in range(V))]
    def phi(x,m):return prod(x[i] for i in range(E) if (m>>i)&1)
    for seed in range(4):
        lam=[F(1+(seed+i)%3,5) for i in range(E)]
        up=[(1+x)/2 if i%2==0 else x for i,x in enumerate(lam)]
        def eig(a,m):return prod(a[i] for i in range(E) if (m>>i)&1)
        def kernel(x,y,a):return sum(eig(a,m)*phi(x,m)*phi(y,m) for m in masks)
        def actual(x,y,a):return sum(prod(1+a[i]*x[i]*y[i]*g[v]*g[w] for i,(v,w) in enumerate(edges)) for g in gauges)/len(gauges)
        for x in configs:
            for y in configs[::3]:
                assert kernel(x,y,lam)==actual(x,y,lam)>0
                assert kernel(x,y,up)==actual(x,y,up)>0
                checks+=2
        h=[F(1)+F(1,3)*phi(x,masks[-1]) for x in configs]
        z=[F((i+2)*(seed+3)%13-6,7) for i in range(len(masks))]
        source=[sum(c*phi(x,m) for c,m in zip(z,masks)) for x in configs]
        coeff=[sum(H*phi(x,m) for H,x in zip(h,configs))/len(configs) for m in masks]
        v=[sum(H*s*phi(x,m) for H,s,x in zip(h,source,configs))/len(configs) for m in masks]
        Z=sum(eig(lam,m)*c*c for m,c in zip(masks,coeff))
        mean=sum(eig(lam,m)*u*c for m,u,c in zip(masks,v,coeff))/Z
        centered=[u-mean*c for u,c in zip(v,coeff)]
        cv=sum(eig(lam,m)*u*u for m,u in zip(masks,centered))/Z
        assert cv==sum(h[i]*h[j]*kernel(x,y,lam)*(source[i]-mean)*(source[j]-mean) for i,x in enumerate(configs) for j,y in enumerate(configs))/(len(configs)**2*Z)
        C=prod((1+b)/(1+a) for a,b in zip(lam,up))
        abs_ref=sum(h[i]*h[j]*kernel(x,y,lam)*abs((source[i]-mean)*(source[j]-mean)) for i,x in enumerate(configs) for j,y in enumerate(configs))/(len(configs)**2*Z)
        quad_up=sum(eig(up,m)*u*u for m,u in zip(masks,centered))/Z
        assert quad_up<=C*abs_ref
        for threshold in range(1,E+1):
            ids=[j for j,m in enumerate(masks) if m.bit_count()>=threshold]
            if not ids:continue
            ratio=max(eig(lam,masks[j])/eig(up,masks[j]) for j in ids)
            tail=sum(eig(lam,masks[j])*centered[j]**2 for j in ids)/Z
            assert 0<=tail<=ratio*quad_up<=ratio*C*abs_ref
            tails+=1
print('Z2 gauge-projected kernel checks:',checks)
print('Z2 normalized signed source tail checks:',tails)

def mul(a,b):
    x,y,z,w=a; A,B,C,D=b
    return (x*A-y*B-z*C-w*D,x*B+y*A+z*D-w*C,x*C-y*D+z*A+w*B,x*D+y*C-z*B+w*A)
def inv(a):return (a[0],-a[1],-a[2],-a[3])
Q=list(tuple(s*int(i==j) for i in range(4)) for j in range(4) for s in (1,-1)); I=Q[0]
reps=[Q[i] for i in [0,1,2,4,6]]
def chars(q):
    j=next(i for i,v in enumerate(q) if v)
    x,y=[(0,0),(1,0),(0,1),(1,1)][j]
    return [1,(-1)**x,(-1)**y,(-1)**(x+y),2*q[0]]
checks=0
for weights in [(9,1,2),(13,1,3),(17,3,2)]:
    raw={q:weights[0] if q[0]==1 else weights[1] if q[0]==-1 else weights[2] for q in Q}
    z=sum(raw.values()); f={q:F(8*w,z) for q,w in raw.items()}
    lam=[sum(f[q]*chars(q)[n] for q in Q)/(8*(2 if n==4 else 1)) for n in range(5)]
    assert all(x>=0 for x in lam)
    for l,r in product(reps,repeat=2):
        actual=F(0)
        for g,h,k in product(Q,repeat=3):
            actual+=f[mul(h,inv(g))]*f[mul(k,inv(h))]*f[mul(mul(mul(l,g),inv(r)),inv(k))]
        actual/=512
        pred=sum(lam[n]**3*chars(l)[n]*chars(r)[n] for n in range(5))
        assert actual==pred>0
        checks+=1
print('Q8 nonabelian triangle character checks:',checks)
```

Actual executed output:

    Z2 gauge-projected kernel checks: 3008
    Z2 normalized signed source tail checks: 28
    Q8 nonabelian triangle character checks: 75

Total 3111 exact rational cases. Additional executed high-precision (not interval-certified) Bessel spot check:

```python
import mpmath as mp
mp.mp.dps=55
checks=0; minmargin=mp.inf
for b in [1,2,4,8,16,32,64,128]:
    for n in range(1,65):
        r=(mp.log(mp.besseli(n+1,2*b))-mp.log(mp.besseli(1,2*b)))-(mp.log(mp.besseli(n+1,b))-mp.log(mp.besseli(1,b)))
        bound=mp.mpf(n*(n+2))/(16*(b+n))
        assert r>=bound
        minmargin=min(minmargin,r-bound);checks+=1
print('High-precision Bessel ratio spot checks:',checks)
print('Minimum observed log margin:',mp.nstr(minmargin,16))
```

Observed 512 checks, minimum observed log margin 0.004440295117545819. These spot checks do not replace the analytic differential inequality. No external or independent internal referee of this new note yet.

## Disposition

The filled planar seam has an exact, all-times, all-representations description via a classical boundary gauge convolution; high representations can be suppressed relative to the actual absolute reflected-source budget without a dimension factor. This removes the need to sum a microscopic activation Taylor series for this particular split, but does not pay neutral small-label physical propagation. The next decisive test is the low-label conditional source overlap on this exact boundary graph, with actual separated budgets and true physical normalization. No mass gap, novelty claim, full spectral truncation of temporal transfer or continuum statement. Preserve the frozen manuscript, register, current worker receipt, operating guide, scheduler and main pending independent review. Additive research evidence only.
