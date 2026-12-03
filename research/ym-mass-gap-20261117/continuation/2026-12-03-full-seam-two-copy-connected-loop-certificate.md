# Full Wilson seam: a two-copy connected support certificate and exact minimal-loop extraction

December 3, 2026 UTC. Track A / C,D1. Starting research checkpoint `7a6e147090fce79a9c3eb8371a5c32466039d8d6`; reconciled against concurrent head `dac1419b84f23c026934c0c09ade0df39e737257`. This is an exact finite-regulator source-dependent diagnostic, not a bound on the continuum mass gap. It complements the [filled planar seam convolution and high-label bound](2026-12-03-full-planar-seam-gauge-convolution-tail.md) and respects the concurrent [failure of all-pairs pulse reconstruction](2026-12-03-wilson-multi-pulse-pinning-and-connected-defect.md). The Gram determinant and Peter–Weyl ingredients are classical. No novelty/priority claim or independent referee claim for this additive note.

## 1. Same filled seam and same physical source

Use the exact fully activated mirrored planar spatial seam of the preceding note, including both crossing interfaces if the lattice is periodic in the split direction. Let E be its tangent spacetime boundary edges, with the matching vertex gauge groups. Use probability Haar measure and the normalized one-plaquette weights f_beta. The gauge-invariant boundary convolution K is positive, with joint edge-label eigenvalue

    w(n) = product_e kappa_(n_e)(beta).

Every invariant intertwiner and representation multiplicity is retained. Let h be the common independent-half boundary probability density and a=h E_half[F | boundary] the signed boundary source density of a fixed real internal source F. Use its actual reflected partner F'. The sources must not cross the interface or change normalization with the following auxiliary parameter. At a finite regulator take F bounded, or justify the corresponding integrals by approximation. In a real orthonormal invariant joint-label basis, write h_i,a_i for their coefficients, w_i for the eigenvalue and S_i={e:n_e(i)>0} for the support. Put k_i=|S_i|. The constant basis vector has h_0=1, a_0=mu_half=E_half F, k_0=0, w_0=1.

For independent parameters 0<=z_e<=1 replace ONLY the crossing face density f_beta by

    f_(z_e) = (1-z_e) + z_e f_beta.

This is a positive local soft-deletion interpolation, not the homogeneous Wilson action except at all z_e=1. The entire inside-half law is unchanged. Its gauge convolution K(z) has exactly the original eigenvectors with eigenvalues

    w_i product_(e in S_i) z_e.

This follows because the Haar convolution has eigenvalue zero on every nontrivial edge type and one on the trivial type. Gauge averaging commutes with these central convolutions. No independence of the interface histories or truncation of the physical temporal transfer is assumed.

## 2. Eliminate the centering ambiguity by a two-copy determinant

Define

    Z(z)=<h,K(z)h>, M(z)=<a,K(z)h>, B(z)=<a,K(z)a>.

These are unnormalized reflected Gram entries; the filled-law mean at z is M(z)/Z(z), not the independent-half Haar mean. The actual modified-law connected covariance is

    C(z)=B(z)/Z(z) - [M(z)/Z(z)]^2.

Set Z=Z(1), and use the original filled normalization in the diagnostic

    G(z) = [Z(z) B(z)-M(z)^2]/Z^2.

It is crucial not to substitute C(z) alone for G(z), or to center by the wrong mean. G(1)=C(1) is the actual connected reflected correlation. Expanding the Gram determinant in the common orthonormal basis gives the exact nonnegative coefficient formula

    G(z) = Z^(-2) sum_(i<j) w_i w_j (h_i a_j-h_j a_i)^2
                         product_e z_e^(1_(e in S_i)+1_(e in S_j)).

The sums converge: K is a contraction, h,a belong to Haar L2 at each finite regulator, and the exterior-product norm is finite. Grouping by the finitely many support-count vectors produces a polynomial with nonnegative coefficients and individual degree at most two. This is an elementary exterior-square Gram identity; no orthogonality between different source means has been assumed. Shifting F by any constant leaves every coefficient invariant. Deleting every seam edge leaves only the constant basis vector and therefore G(0)=0, even if the original filled-law centered source has a nonzero Haar constant.

For an observable expression entirely in the ORIGINAL fully interacting path law, let X_1,X_2 be independent copies of that law. If U_e(X) is the actual crossing plaquette group element, set

    R_z(X)=product_e [ z_e+(1-z_e)/f_beta(U_e(X)) ].

The normalized weight f_beta is used here; replacing it by an unnormalized Boltzmann factor would change the ratios. Exact change of density gives E_full R_z=Z(z)/Z. Expanding two independent copies gives

    G(z)= (1/2) E_(full tensor full)[
         R_z(X_1) R_z(X_2)
         (F_L(X_1)-F_L(X_2))(F_R(X_1)-F_R(X_2)) ].

All temporal faces and interior Wilson interactions are retained in the measure on the right. This is an identity for a generally signed test with a nonnegative result, not an assertion that the integrand is nonnegative. It neither assumes bounded variance of the importance weight nor gives a practical simulation algorithm at z=0. Alternatively calculate the three Gram entries on the positive auxiliary law and use its actual seam partition ratio. The ratio is not optional.

## 3. Gauge invariance identifies the first nonzero support class

Take a common z for every boundary edge. Let

    G(z)=sum_(d=0)^(2|E|) b_d z^d,  b_d>=0.

For a simple, nonaliasing bipartite rectangular boundary graph with no cycles shorter than four, no occupied vertex may have degree one in a nonzero invariant edge-label support. A lone nontrivial SU(2) irrep at a vertex has no invariant vector. Consequently every nonempty support contains a cycle. A support with four edges must be a four-cycle, with identical nontrivial label n around it by the two-valence invariant condition, and with one-dimensional invariant subspace. There is no five-edge support: a nonempty component uses at least four edges; a connected five-edge simple bipartite support of minimum degree two has at most five vertices, four vertices permit at most four edges, and five vertices would require a five-cycle. The no-aliasing hypothesis excludes length-two wrap edges. If length-four wrap cycles exist, include them along with elementary plaquettes. The assertion about degrees is not made on a general graph lacking these hypotheses.

The pair of constant vectors contributes zero. Pairs of nonempty supports have total degree at least eight. Thus b_0=b_1=b_2=b_3=b_5=0, and

    b_4 = Z^(-2) sum_(gamma: four-cycle) sum_(n>=1)
          kappa_n(beta)^4 | E_half[(F-mu_half) chi_n(U_gamma)] |^2.

Each unoriented four-cycle is counted once. The loop character chi_n has Haar norm one, since the holonomy is Haar under the unweighted product Haar reference. This does NOT mean the interacting boundary distribution is Haar. The coefficient is an exact source-centered loop contribution to the two-copy measure, not the four-edge projection of the previously filled-centered one-copy vector; the two positive decompositions have different weights and normalization.

In particular a single true full-law center m=M(1)/Z need not imply a_0-m h_0=0. The determinant removes this ambiguity by cancelling the constant-constant term, not by pretending the constant coefficient of that one-copy source vanishes.

## 4. Explicit enclosure of low-support weight

For 0<z<=1, positivity gives

    0 <= G(z)/z^4-b_4 <= z^2 G(1),
    sum_(d<=r) b_d <= z^(-r) G(z)     (integer r>=4).

The first bound follows from absence of degree five and all higher degrees being at least six. Thus an actual upper enclosure for the normalized reweighted signed two-copy observable, with its true partition ratio, yields a rank-free enclosure for the leading neutral loop weight and an upper test for all small total support sizes. An evaluation error delta in G(z) costs delta/z^4 in the first bound (plus the error of the G(1) budget in the lower enclosure); very small z is not automatically numerically advantageous.

There is also an exact way to isolate one four-cycle gamma: set z_e=0 off gamma and the common parameter z on gamma. Only the constant and the single-cycle character sectors can remain, so

    G_gamma(z)=b_(gamma,4) z^4 + b_(gamma,8) z^8,
    b_(gamma,4)=[G_gamma(z)-z^8 G_gamma(1)]/(z^4-z^8),   0<z<1.

The same original denominator Z^2 is kept in both tests. Both coefficients are nonnegative. For general S, setting z_e=0 on S and one elsewhere gives the sum of two-copy coefficient weights for which BOTH supports avoid S. These are exact set-deletion tests; they do not treat deleted faces as the original homogeneous theory.

The physically difficult estimate is the actual size of these normalized, source-weighted tests at fixed physical separation and across the continuum/large-volume limits. The first support class is now explicitly identifiable and can be tested without enumerating high-dimensional invariant bases, but small support is not the same as small label: a four-cycle can carry any n. Nor is small label the same as small support or low physical energy. Combine with the preceding high-label analysis only after accounting for the different two-copy measure; do not directly identify the two tails. Neither the determinant positivity nor its leading coefficient formula proves small overlap. The total polynomial degree increases with the boundary size, and this note supplies no uniform reweighting or sampling budget. No new mass-gap theorem is inferred.

## 5. Executed exact checks

Python 3 standard-library rational arithmetic, on three finite Z2 gauge-projected boundary graphs. These are exact algebra/normalization controls, not numerical SU(2) Wilson simulations. SU(2) degree-four classification uses the analytic two-valence argument above. The following script was actually run locally; the results below are the execution output.

```python
from fractions import Fraction as Q
from itertools import product, combinations
from collections import defaultdict
from math import prod

def masks_for(V,E):
    return [m for m in range(1<<len(E)) if all(sum((m>>i)&1 for i,(u,v) in enumerate(E) if j in (u,v))%2==0 for j in range(V))]
def chi(x,m): return prod(x[i] for i in range(len(x)) if (m>>i)&1)
def pair_dot(a,b): return sum(x*y for x,y in zip(a,b))
def poly_value(p,z): return sum(c*z**k for k,c in p.items())

checks=defaultdict(int)
graphs=[(4,[(0,1),(1,2),(2,3),(3,0)]), (6,[(0,1),(1,2),(2,3),(3,0),(1,4),(4,5),(5,2)]), (8,[(0,1),(1,2),(2,3),(3,0),(4,5),(5,6),(6,7),(7,4)])]
for V,E in graphs:
    ms=masks_for(V,E); N=len(ms)
    assert all(m==0 or m.bit_count()>=4 for m in ms)
    assert all(m.bit_count()!=5 for m in ms)
    rep={}
    for x in product((-1,1),repeat=len(E)):
        signature=tuple(chi(x,m) for m in ms)
        rep.setdefault(signature,x)
    sig=list(rep); xs=[rep[t] for t in sig]
    assert len(sig)==N
    for i,j in product(range(N),repeat=2):
        assert sum(t[i]*t[j] for t in sig)==N*(i==j)
    for seed in range(16):
        h0=[Q(1+(i*7+seed*3+i*seed)%11) for i in range(N)]
        h=[x*N/sum(h0) for x in h0]
        F=[Q(((i+3)*(seed+5)+2*i*i)%17-8,5) for i in range(N)]
        a=[x*y for x,y in zip(h,F)]
        hv=[sum(h[j]*sig[j][i] for j in range(N))/N for i in range(N)]
        av=[sum(a[j]*sig[j][i] for j in range(N))/N for i in range(N)]
        assert hv[0]==1
        lam=[Q(1+(seed+2*i)%4,6) for i in range(len(E))]
        w=[prod(lam[e] for e in range(len(E)) if m>>e&1) for m in ms]
        occ=[m.bit_count() for m in ms]
        poly=defaultdict(Q)
        for i,j in combinations(range(N),2):
            poly[occ[i]+occ[j]]+=w[i]*w[j]*(hv[i]*av[j]-hv[j]*av[i])**2
        total=poly_value(poly,Q(1))
        Z=sum(w[i]*hv[i]**2 for i in range(N))
        M=sum(w[i]*hv[i]*av[i] for i in range(N))
        S=sum(w[i]*av[i]**2 for i in range(N))
        assert total==Z*S-M*M>=0
        assert poly[0]==poly[1]==poly[2]==poly[3]==poly[5]==0
        assert poly[4]==sum(w[i]*(av[i]-av[0]*hv[i])**2 for i in range(1,N) if occ[i]==4)
        checks['degree and loop coefficient']+=1
        baseK=[[sum(w[i]*u[i]*v[i] for i in range(N)) for v in sig] for u in sig]
        for z in [Q(0),Q(1,8),Q(1,3),Q(1,2),Q(3,4),Q(1)]:
            wz=[wi*z**ki for wi,ki in zip(w,occ)]
            K=[[sum(wz[i]*u[i]*v[i] for i in range(N)) for v in sig] for u in sig]
            assert all(k>0 for row in K for k in row)
            Zz=sum(h[i]*h[j]*K[i][j] for i,j in product(range(N),repeat=2))/N**2
            Mz=sum(a[i]*h[j]*K[i][j] for i,j in product(range(N),repeat=2))/N**2
            Sz=sum(a[i]*a[j]*K[i][j] for i,j in product(range(N),repeat=2))/N**2
            d=poly_value(poly,z)
            assert d==Zz*Sz-Mz**2
            p=[(i,j,h[i]*h[j]*baseK[i][j]/(N*N*Z)) for i,j in product(range(N),repeat=2)]
            replica=Q(0)
            for (i,j,pij),(k,l,pkl) in product(p,repeat=2):
                replica+=pij*pkl*(F[i]-F[k])*(F[j]-F[l])*(K[i][j]/baseK[i][j])*(K[k][l]/baseK[k][l])/2
            assert replica==d/Z**2
            checks['normalized replica identity']+=1
            if z>0:
                assert 0<=d/z**4-poly[4]<=z*z*total
                for r in [4,6,8]:
                    assert sum(v for k,v in poly.items() if k<=r)<=d/z**r
                    checks['low-support upper bound']+=1
                checks['leading coefficient enclosure']+=1
        for edge_mask in range(1<<len(E)):
            w0=[wi if (m&edge_mask)==0 else Q(0) for wi,m in zip(w,ms)]
            z0=sum(w0[i]*hv[i]**2 for i in range(N));m0=sum(w0[i]*hv[i]*av[i] for i in range(N));s0=sum(w0[i]*av[i]**2 for i in range(N))
            expected=sum(w[i]*w[j]*(hv[i]*av[j]-hv[j]*av[i])**2 for i,j in combinations(range(N),2) if (ms[i]|ms[j])&edge_mask==0)
            assert z0*s0-m0*m0==expected>=0
            checks['exact simultaneous-support deletion']+=1
        for gamma in [m for m in ms if m.bit_count()==4]:
            def G(z):
                wg=[wi*z**ki if (m&~gamma)==0 else Q(0) for wi,ki,m in zip(w,occ,ms)]
                return (sum(wg[i]*hv[i]**2 for i in range(N))*sum(wg[i]*av[i]**2 for i in range(N))-sum(wg[i]*hv[i]*av[i] for i in range(N))**2)
            z=Q(1,2); coefficient=(G(z)-z**8*G(Q(1)))/(z**4-z**8)
            idx=ms.index(gamma)
            assert coefficient==w[idx]*(av[idx]-av[0]*hv[idx])**2
            checks['isolated-loop extraction']+=1

u=Q(1,2); w=Q(1,16); h=[Q(1),u]; a=[u,Q(1)]
Z=1+w*u*u; M=u*(1+w); m=M/Z
s0=a[0]-m*h[0]
D=(1+w*u*u)*(u*u+w)-M*M
assert s0!=0 and D==w*(1-u*u)**2
assert (a[0]-a[0]*h[0])==0
print('constant-mode control: full mean =',m,'side mean =',u,'centered Haar constant =',s0,'two-copy determinant =',D)
for k,v in checks.items(): print(f'{k}: {v}')
print('total exact cases (including constant control):',sum(checks.values())+1)
```

Executed output:

    constant-mode control: full mean = 34/65 side mean = 1/2 centered Haar constant = -3/130 two-copy determinant = 9/256
    degree and loop coefficient: 48
    normalized replica identity: 288
    low-support upper bound: 720
    leading coefficient enclosure: 240
    exact simultaneous-support deletion: 6400
    isolated-loop extraction: 80
    total exact cases (including constant control): 7777

The constant-mode control explicitly falsifies identifying filled-law centering with a vanishing Haar constant even in a one-loop gauge-projected positive kernel. The numerical controls do not independently review the SU(2) proof or establish the continuum source bound.

## Disposition

Exact two-copy connected support polynomial on the full filled planar seam, original-law reweighted observable identity, and leading four-cycle source certificate with explicit finite-z enclosure. This is a diagnostic refinement of C/D1, not closure of C or D1. Next decisive test: derive a physical-scale upper bound for the actual normalized signed source's loop responses in this certificate; price reweighting/partition and support-size costs before attempting sums over loops. If these costs cannot be paid, switch to an original-law conditional regression or a genuinely controlled spatial multiscale argument, rather than claiming decay from formal positive coefficients. Calvin's concurrent report, receipt, register, frozen manuscript, operating plan and main are left intact. Independent mathematical review remains necessary before promotion.
