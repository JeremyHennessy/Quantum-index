# Interior SU(2) Wilson single-link elimination: an exact moment hierarchy and reflected-source error bounds

December 3, 2026 UTC. Track A / C,D1. Base `7b6cbf5795a3d180363c0aa16423784c42f57be0`. This pivots from the [quadratic angular midpoint comparison](2026-12-03-full-seam-quadratic-angular-loop-comparison.md) to an actual interior link of the original homogeneous Wilson action. It extends the [signed pivot Gram reduction](2026-12-03-actual-wilson-signed-pivot-gram.md) from zero-sum weights and a fixed asymptotic expansion to an explicit finite-depth recursion for general weighted plaquette responses. The integration-by-parts method is classical lattice Schwinger–Dyson/loop-equation machinery: see [Abdelghani–Nissim, Geometric Derivation of the Finite N Master Loop Equation](https://arxiv.org/abs/2309.07399) and [Chatterjee–Frasca–Ghoshal–Groote, Exact Lattice Identities and Continuum-Limit Dyson–Schwinger Equations](https://arxiv.org/abs/2608.05415). These references support attribution of the method, not a priority claim or an endorsement of any proposed continuum closure. No independent referee has yet reviewed this note.

## 1. Actual single-link geometry and contact-free pairing

Work on the original compact SU(2) Wilson probability law, with all couplings beta>=1, full periodic action, and the nonaliasing compatible geometry of the [marked action proof](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Assume the bounded log(2+beta)/N condition there when claiming regulator-uniform moments. No gauge-fixed approximation, deleted plaquette or Gaussian dynamics is used.

At a genuine interior link e orient the m=6 incident plaquettes using a common quaternion chart. The integration variable is U in S^3 and the staple targets are z_l in S^3, all measurable in the complement G of e. Put S=sum_l z_l and Q=U dot S. The exact conditional Gibbs density on probability Haar is proportional to exp(beta Q). Each plaquette deficit is h_l=1-U dot z_l. For any deterministic real weights w_l define W=sum w_l, wbar=W/m, v_l=w_l-wbar, V=sum_l v_l z_l, and

    A = beta sum_l h_l = beta(m-Q),
    B = beta sum_l v_l h_l = -beta U dot V,
    K = beta(m^2-|S|^2) = beta sum_(l,j)(1-z_l dot z_j),
    H = -beta S dot V = beta sum_(l,j) v_l(1-z_l dot z_j).

Here K,H are genuine gauge-invariant polynomials in relative staples. Each z_l dot z_j is the scalar part of the closed walk obtained by following one staple and returning along the other; these are products of at most six original links, with any exact backtracks retained or cancelled. K,H do not involve the integrated link. All weights are held fixed in the conditional calculation. The weighted observable is beta sum w_l h_l = wbar A+B. Write v_max=max_l |v_l|. Deterministically, including S=0,

    0<=K<=2m A,      |H|<=v_max K,      |B|<=v_max A.

For K use m-|S|<=m-Q and m+|S|<=2m. For H use the nonnegative relative staple deficits and the zero sum of v. There is no division by |S| in any formula below. If F is any real source measurable in G, conditional expectation gives E[F A^k]=E[F E(A^k|G)] and the analogous relation for A^k B. This is an exact actual-law identity, not a contact approximation. In particular the complete source may lie in a separated open reflection half.

## 2. Exact conditional generator and two coupled recurrences

In the unit-radius S^3 metric use the single-link generator L=Delta+beta grad Q dot grad, only as an integration-by-parts device. It is not identified with either the physical transfer Hamiltonian or a many-link relaxation rate. For linear coordinate functions U dot a one has Delta(U dot a)=-3(U dot a) and grad(U dot a) dot grad(U dot c)=a dot c-(U dot a)(U dot c). Compactness and the exact conditional density give E[L f|G]=0 for any smooth f of this link. Define Gamma as the ordinary gradient scalar product, so L(fg)=f Lg+g Lf+2 Gamma(f,g).

The four required polynomials are

    L A = beta(K+3m)-(2m beta+3) A + A^2,
    L B = beta H-(m beta+3) B + A B,
    Gamma(A,A) = -beta K+2m beta A-A^2,
    Gamma(A,B) = -beta H+m beta B-A B.

These formulas follow directly from the two sphere identities; no expansion in beta or assumption on the staple field occurs. Set M_k=E[A^k|G], P_k=E[A^k B|G], M_0=1 and negative-index terms to zero. For every integer k>=1, integration by parts on A^k yields

    [2m+(k+2)/beta] M_k
      = [K+(2k+1)m] M_(k-1)
        -(k-1)K M_(k-2) + M_(k+1)/beta.                         (1)

For every integer k>=0, integration by parts on A^k B yields

    [(2k+1)m+(k+1)(k+3)/beta] P_k
      = H[M_k-2k M_(k-1)]
        + k[K+(2k+3)m] P_(k-1) - k(k-1)K P_(k-2)
        + (k+1) P_(k+1)/beta.                                  (2)

For k=0 the terms with k are zero and the first term is H. All quantities here are in the original finite-regulator conditional law. The exact first equations are particularly useful:

    M_1 = (K+3m+M_2/beta)/(2m+3/beta),
    P_0 = (H+P_1/beta)/(m+3/beta).

Thus a separated signed local plaquette response is related exactly to closed relative-staple loops plus higher local action moments. In contrast to a pointwise Bessel asymptotic around a large staple field, the equations are valid at zero field and antipodal or noncommuting targets. This is not a closure of the global loop equations.

## 3. Finite-depth exterior elimination with original-law error control

Let d be a FIXED nonnegative integer. Define exterior approximants m_k^[d], p_k^[d] by the following finite recursion. In (1) and (2) use the approximants at the CURRENT depth for the lower-index terms and M_k in (2), and use the approximants at depth d-1 for the higher-index terms M_(k+1), P_(k+1). At depth zero OMIT the higher-index terms. Set m_0^[d]=1 and negative-index approximants zero. For each depth first determine the needed m's, then p's in ascending k; to compute a given k,d only finitely many smaller-depth indices up to k+d+1 are needed. Positive denominators depend only on m,k,beta. These are exterior polynomials in K,H with deterministic rational-in-beta coefficients. For instance

    m_1^[0]=(K+3m)/(2m+3/beta),     p_0^[0]=H/(m+3/beta),

and the depth-one versions retain the explicit depth-zero approximants of M_2 and P_1 in the numerators of the exact first equations.

On the stated compatible original Wilson pages the marked-action theorem gives E exp(delta A)<=C for a sufficiently small fixed delta>0, uniform in the ambient volume and beta with the stated log-period budget. Hence A has every fixed positive moment bounded independently of the regulator. Conditional Jensen gives the same type of bounds for M_k and P_k/v_max in every fixed L^r (r>=1); if v_max=0 then P_k=0. K and H/v_max have all fixed moments uniformly bounded by the deterministic inequalities above. These are ambient moment bounds, not a pointwise assertion of small A for every exterior.

For fixed k,d,r, induction in depth and then ascending index yields

    ||M_k-m_k^[d]||_r <= C_(k,d,r) beta^(-d-1),
    ||P_k-p_k^[d]||_r <= C_(k,d,r) v_max beta^(-d-1).             (3)

Proof: subtract the approximant equation from its exact equation. At depth zero each missing high-index term is 1/beta times a true moment; its norm is bounded. At higher depth that term is 1/beta times the already paid previous-depth error. Remaining terms multiply current-depth smaller-index errors by K or H, or constants. Apply Holder with the higher fixed L^r moments as needed. For P use the proven M bounds at the same depth first. The denominators are bounded below by 2m or (2k+1)m. The induction is carried out for every fixed finite r, so changing to 2r in a multiplication is legitimate. No high-index unknown at the same depth is invoked. This gives (3) without an exceptional-field split. Constants are allowed to grow with k,d,r; there is no claim of a convergent series, uniform growing order, or an error at d proportional to log(1/a).

In particular define the exterior approximation to the weighted star by

    A_w^[d] = wbar m_1^[d] + p_0^[d].

Its actual conditional-mean residual obeys

    || E[beta sum w_l h_l |G] - A_w^[d] ||_2
      <= C_d max_l |w_l| beta^(-d-1).                            (4)

This includes general nonzero sum weights, the zero-sum signed contrast of the earlier pivot report, and an individual plaquette (w_l=1 at one face, zero elsewhere). The depth-zero approximation carries the universal radial mean term as well as the relative-staple action. The higher-order corrections are explicit polynomials on the original exterior, not new variables introduced in the physical measure.

## 4. Preserve the physically normalized source without a coincident norm

Let theta be a reflection through spatial site planes (or a genuine link reflection with the compatible geometry), and F a real gauge-invariant source wholly in one open half, centered in the ACTUAL periodic Wilson law. The entire tested pivot star, including its staple paths, is wholly inside the other open half with positive stencil clearance. Reflection positivity makes the sesquilinear form on one half positive. Denote the genuine reflected source budget C_F=E[F theta F]>=0; this is the complete signed reflected quantity in the source's actual units, not a raw coincident variance. For any real gauge-invariant J in the opposite half, reflection positivity and ordinary Cauchy–Schwarz give

    |E[F J]| <= sqrt(C_F) sqrt(E[J theta J])
              <= sqrt(C_F) ||J||_2.

Take J=E[A_w|G]-A_w^[d], a measurable local function of the staple paths on the opposite half. Its exact conditional support avoids F, so E[F A_w]=E[F E[A_w|G]]. Combining with (4) proves the separated response comparison

    |Cov_full(F,A_w) - Cov_full(F,A_w^[d])|
       <= C_d max_l |w_l| beta^(-d-1) sqrt(C_F).                 (5)

The same formula applies after actual centering if F was initially uncentered; then C_F is the centered reflected budget. No cutoff-uniform coincident norm of F, bounded source sup norm across meshes, independence of neighboring plaquettes, or modified partition normalization is required. If the qualified separated source budget stays bounded along the ordered pages, the fixed-order error tends to zero at logarithmic running. This is a quantitative reduction of a fixed local response at positive physical separation to actual exterior relative-loop responses.

For a declared finite collection of pivots wholly in the opposite half and whose complete test stencils avoid the source, the individual inequalities add with the weighted sum of the local constants. This does not justify square summation, nor does it imply that the new staple loops avoid other pivots. Recursive elimination across a spatial region grows and overlaps loop supports; (3) is a hierarchy in the **single-link** action moments, not a multiscale spatial contraction. A fixed inverse power of beta is only logarithmic in 1/a, and cannot be asserted to compensate an arbitrary mesh power or a growing number of marked cells.

The decisive remaining physical problem is bounding the complete normalized source's connected response to the retained interacting relative loops, and paying the growth of these supports under a controlled spatial elimination or a different dynamical mechanism. The neutral source itself is not identified with this local star. Neither the inverse stress moment nor the mass-gap threshold is proved.

## 5. Reproducibility: executed algebra and numerical conditional checks

The following Python 3 fixture was run in the working environment (SymPy, NumPy and SciPy; OPENBLAS_NUM_THREADS=1). It tests exact polynomial identities and numerical integration of the single-link radial conditional law for prescribed arbitrary SU(2) staple targets, not simulation of the full lattice. The quadrature comparisons are floating-point consistency checks, not interval-certified bounds.

```python
from functools import lru_cache
import numpy as np
from scipy.special import roots_jacobi
import sympy as sp

A,B,K,H,b,m=sp.symbols('A B K H beta m')
LA=b*(K+3*m)-(2*m*b+3)*A+A**2
LB=b*H-(m*b+3)*B+A*B
GAA=-b*K+2*m*b*A-A**2
GAB=-b*H+m*b*B-A*B
def L(f):
    return sp.expand(sp.diff(f,A)*LA+sp.diff(f,B)*LB
                     +sp.diff(f,A,2)*GAA+2*sp.diff(f,A,B)*GAB)
checks=0
for k in range(1,25):
    expected=k*(b*(K+(2*k+1)*m)*A**(k-1)
                -(2*m*b+k+2)*A**k+A**(k+1))
    if k>=2: expected-=k*(k-1)*b*K*A**(k-2)
    assert sp.expand(L(A**k)-expected)==0
    checks+=1
for k in range(25):
    expected=b*H*A**k-((2*k+1)*m*b+(k+1)*(k+3))*A**k*B+(k+1)*A**(k+1)*B
    if k: expected+=-2*k*b*H*A**(k-1)+k*b*(K+(2*k+3)*m)*A**(k-1)*B
    if k>=2: expected-=k*(k-1)*b*K*A**(k-2)*B
    assert sp.expand(L(A**k*B)-expected)==0
    checks+=1
print('Exact symbolic recurrence identities:',checks)

m=6
nodes={n:roots_jacobi(n,.5,.5) for n in (256,512)}
def moments(z,w,beta,n,kmax=9):
    S=(z[:3]+z[3:]).sum(axis=0)
    s=np.linalg.norm(S); v=w@z; H=-beta*(v@S); K=beta*(m*m-s*s)
    x,p=nodes[n]; p=p*np.exp(beta*s*(x-1));p/=p.sum()
    a=beta*(m-s*x)
    f=np.zeros_like(x) if s<1e-13 else -beta*(v@S/s)*x
    M=np.array([p@(a**k) for k in range(kmax+1)])
    N=np.array([p@(a**k*f) for k in range(kmax+1)])
    return K,H,M,N

def approximants(K,H,beta):
    t=1/beta
    @lru_cache(None)
    def M(k,d):
        if k<0:return 0.
        if k==0:return 1.
        return ((K+(2*k+1)*m)*M(k-1,d)-(k-1)*K*M(k-2,d)
                +(t*M(k+1,d-1) if d else 0.))/(2*m+(k+2)*t)
    @lru_cache(None)
    def N(k,d):
        if k<0:return 0.
        return (H*(M(k,d)-2*k*M(k-1,d))+k*(K+(2*k+3)*m)*N(k-1,d)
                -k*(k-1)*K*N(k-2,d)+(k+1)*t*(N(k+1,d-1) if d else 0.))/((2*k+1)*m+(k+1)*(k+3)*t)
    return M,N
rng=np.random.default_rng(20261203)
checks=0; maxrel=0.; maxref=0.; nfields=0
for beta in (1.,4.,16.,64.,256.):
    for seed in range(12):
        z=rng.normal(size=(m,4));z/=np.linalg.norm(z,axis=1,keepdims=True)
        if seed%4==0:
            z=np.array([1.,0,0,0])+rng.normal(size=(m,4))*.3/np.sqrt(beta)
            z/=np.linalg.norm(z,axis=1,keepdims=True)
        elif seed%4==1:
            z[3:]=-z[:3]
        elif seed%4==2:
            z[:]=[1.,0,0,0]
        w=rng.integers(-4,5,size=m).astype(float);w[-1]=-w[:-1].sum()
        K,H,M,N=moments(z,w,beta,512);_,_,Ml,Nl=moments(z,w,beta,256)
        for arr,low in ((M,Ml),(N,Nl)):
            maxref=max(maxref,np.max(np.abs(arr-low)/(1+np.abs(arr)+np.abs(low))))
        for k in range(1,9):
            a=(2*m+(k+2)/beta)*M[k]
            terms=[(K+(2*k+1)*m)*M[k-1],-(k-1)*K*M[k-2] if k>=2 else 0,M[k+1]/beta]
            rel=abs(a-sum(terms))/(1+abs(a)+sum(map(abs,terms)))
            maxrel=max(maxrel,rel);assert rel<2e-9;checks+=1
        for k in range(9):
            a=((2*k+1)*m+(k+1)*(k+3)/beta)*N[k]
            terms=[H*(M[k]-2*k*M[k-1]) if k else H,
                   k*(K+(2*k+3)*m)*N[k-1] if k else 0,
                   -k*(k-1)*K*N[k-2] if k>=2 else 0,(k+1)*N[k+1]/beta]
            rel=abs(a-sum(terms))/(1+abs(a)+sum(map(abs,terms)))
            maxrel=max(maxrel,rel);assert rel<2e-9;checks+=1
        nfields+=1
print('Conditional staple configurations:',nfields)
print('Numerical conditional recurrence checks:',checks)
print('Maximum scaled recurrence residual:',format(maxrel,'.8g'))
print('Maximum scaled quadrature refinement discrepancy:',format(maxref,'.8g'))

w=np.array([1.,-1.,2.,-2.,1.,-1.]);u=rng.normal(size=(m,3))*.6
for beta in (16.,32.,64.,128.,256.):
    z=np.column_stack((np.ones(m),u/np.sqrt(beta)))
    z/=np.linalg.norm(z,axis=1,keepdims=True)
    K,H,M,N=moments(z,w,beta,512);Mp,Np=approximants(K,H,beta)
    for d in range(4):
        print(int(beta),d,format(abs(M[1]-Mp(1,d)),'.8g'),
              format(abs(N[0]-Np(0,d)),'.8g'))
```

Observed output (the last loop's heading is omitted in the displayed script):

    Exact symbolic recurrence identities: 49
    Conditional staple configurations: 60
    Numerical conditional recurrence checks: 1020
    Maximum scaled recurrence residual: 7.2976427e-12
    Maximum scaled quadrature refinement discrepancy: 6.9990919e-12

    beta, depth, absolute errors M1,P0 on a fixed thermal-scale staple family:
    16 0 0.096228002 0.079510381
    16 1 0.0049193409 0.0056746531
    16 2 0.00033231534 0.00047845125
    16 3 2.6418918e-05 4.4508043e-05
    32 0 0.050850531 0.043710371
    32 1 0.0013459528 0.0016329875
    32 2 4.7206452e-05 7.2148733e-05
    32 3 1.9520647e-06 3.5191805e-06
    64 0 0.026177174 0.022959445
    64 1 0.00035281829 0.0004392164
    64 2 6.3099446e-06 9.9421611e-06
    64 3 1.3317617e-07 2.485301e-07
    128 0 0.013286139 0.011772218
    128 1 9.0376127e-05 0.00011397959
    128 2 8.1632886e-07 1.3061742e-06
    128 3 8.7124779e-09 1.653233e-08
    256 0 0.0066937338 0.0059614308
    256 1 2.287425e-05 2.9037433e-05
    256 2 1.0385445e-07 1.6742931e-07
    256 3 5.7903549e-10 1.0663088e-09

The initial numerical run failed the 2e-9 recurrence tolerance at beta=1 on an exactly zero-field fixture: H was computed as 8.913e-16 instead of zero and then amplified by a high moment. This was resolved by summing the intentionally opposite staple pairs together and enforcing integer zero-sum weights with the final coefficient. The tolerance was not loosened. The symbolic tests passed on both runs. The final numerical residuals and refinement comparison are recorded above. The fixed thermal-scale family is an illustration of the finite-depth approximation, not evidence of uniform decay under the full Wilson law. No full-lattice numerical experiment or independent external review was performed.

## Disposition and next test

The exact single-link conditional recurrences and fixed-depth, original-law reflected-source estimate eliminate the need for a large-staple denominator and a coincident source norm in this restricted local replacement problem. This extends the earlier zero-sum pivot reduction but leaves its core obstacle: the actual interacting relative-loop responses. Do not extrapolate the local hierarchy to uniform physical-space mixing. Next investigate closure or a controlled growth estimate for the retained **connected source-to-relative-loop responses** under a genuine spatial elimination; if not paid, retain the obstruction and switch mechanisms. No physical inverse moment or Yang–Mills mass gap established. Preserve the existing authoritative receipt/register, frozen manuscript, approved application, operating guide, scheduler and main; this additive research note awaits internal mathematical review. No Phase 15 or publication.
