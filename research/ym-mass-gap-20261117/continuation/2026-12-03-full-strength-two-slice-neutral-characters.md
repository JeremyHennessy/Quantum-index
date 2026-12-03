# Full-strength two-slice SU(2) seam restoration: exact neutral character coupling and source covariance

December 3, 2026 UTC. Track A / C,D1. Base `d27195f1a3aa718f1146882cce07cd55460bfcec`. This is a nonperturbative calculation for **one crossing plaquette activated at two selected time slices**, not a comparison to the continuously activated isotropic Wilson theory. The actual internal spatial Wilson actions, all temporal plaquettes, Gauss law and original thermal period are retained. It extends the [conditional rectangle Hessian](2026-12-03-wilson-neutral-seam-rectangle-hessian.md), [independently reviewed averaged covariance Hessian](2026-12-03-wilson-thermal-neutral-interface-covariance-hessian.md) and [zero-seam winding charge control](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md). Classical inputs are SU(2) Peter–Weyl orthogonality and the [Bessel integral](https://dlmf.nist.gov/10.32.E2); no scientific priority claim.

## 1. Exact reference interaction at arbitrary nonnegative activation

Use the same nonaliasing seam geometry, with distinct crossing edges x,y of a single selected face p. Set its activation coefficients to c,d>=0 at times 0,k (in the convention exp(c Re U_p)), with 1<=k<=N/2; all other crossing magnetic terms remain zero. Full Wilson strength at these two times is c=d=beta. The internal side histories are L,R; their independent zero-crossing path reference is mu_L tensor mu_R. The internal temporal parallel transports define rectangle holonomies l,r for these times, each with gauge-invariant class. Orientations or their inverses give the same real SU(2) characters.

Write d_n=n+1, chi_n the type-n character, phi_n=chi_n/d_n, and kappa_n(b)=I_(n+1)(b)/I_1(b) with continuous extension at b=0, kappa_0=1. The normalized one-plaquette density f_b(U)=exp(b Re U)/int exp(b Re V)dV has character expansion

    f_b(U)=sum_(n>=0) d_n kappa_n(b) chi_n(U).

For finite b this is absolutely uniformly convergent by the Bessel power series and |chi_n|<=d_n. The genuine temporal crossing kernel K has scalar kappa_n(beta) on each coefficient of type n. First compute a comparison integral in which the long complementary arc of length N-k is replaced by its constant term; the shorter crossing paths on x,y have independent Haar starts and their genuine K^k transitions. The two-time character integral is

    E[chi_n(W_0) chi_m(W_k)]
      = delta_(n,m) kappa_n(beta)^(2k) phi_n(l) phi_n(r).

Here W_i denotes the group-valued face holonomy, not its scalar part. To prove it, condition on the two initial crossing links and apply K^k to each fundamental matrix coefficient of the later type m (in the type-m representation). This pays kappa_m(beta) twice. In frames transported back to time zero, integrate the first Haar crossing link by Schur orthogonality; distinct n,m vanish and the equal-type contraction is chi_n of the remaining product divided by d_n. Integrate the other crossing link by the conjugation average, giving chi_n(l) chi_n(r)/d_n^2. This is valid for arbitrary noncommuting internal histories, not just flat fields. At n=m=1 it recovers the previously checked factor 1/4 for the normalized fundamental traces.

Multiplying the two normalized magnetic weights and summing gives the exact shorter-arc reference factor

    G(l,r)=1+sum_(n>=1) a_n phi_n(l) phi_n(r),
    a_n=d_n^2 kappa_n(c) kappa_n(d) kappa_n(beta)^(2k) >= 0.

At c=d=beta this is a_n=d_n^2 kappa_n(beta)^(2(k+1)). G is strictly positive because it is an integral of positive factors; its summands need not be positive. A single activation has exactly constant reference factor 1. The coupled two-time term retains every representation, including neutral returns at full selected strength; no Taylor truncation in c,d occurs.

## 2. Actual original-period winding error, uniform in activation

For clarity the expression above is exact for the comparison integral, not for the finite-period twisted crossing trajectories. As in the prior charged-tail report, define

    r_beta=(1+3/(2 beta))^(-1),
    eps_m=(1+r_beta^m)/(1-r_beta^m)^3-1.

For any internal temporal transports the true long complementary crossing kernel differs pointwise from 1 by at most eps_(N-k), since kappa_n(beta)<=r_beta^n and |chi_n|<=d_n. Integrating the two actual marked crossing trajectories with their positive two-time magnetic weights therefore gives a factor between (1-eps_(N-k))^2 G and (1+eps_(N-k))^2 G. This comparison is relative, independent of c,d: no factor exp(c+d) is lost. Scalar plaquette normalizers cancel from the final path law. Every other crossing trajectory contributes its actual twisted trace between 1-eps_N and 1+eps_N.

If M is the number of crossing edges, put E=2 eps_(N-k)+(M-2) eps_N. For eps_(N-k)<=1/4 and E sufficiently small, the true internal path law of the partially activated action and the law mu_G with density G/Z_G relative to mu_L tensor mu_R satisfy a two-sided normalized relative log bound C E (integrate the pointwise bounds for the normalizer). This compares the genuine original-period laws, not a globally normalized altered transfer spectrum. For k=O(beta), beta=O(log(1/a)), N comparable to 1/a and polynomial M, E is superpolynomially small in a. The same argument holds for arbitrarily large nonnegative c,d on this two-slice geometry; it does not permit adding more activated times by independence.

## 3. Uniform finite-character reduction at the thermal kinetic time scale

Set beta>=1 and k>=ceil(4 beta) with k<=N/2. Since log(1+3/(2 beta))>=3/(5 beta), x=r_beta^(2k)<=exp(-24/5)<1/16. Therefore, even for c,d arbitrary,

    S=sum_(n>=1) a_n <= (1+x)/(1-x)^3-1 <= 1/2,
    1/2 <= G <= 3/2,
    1/2 <= Z_G <= 3/2.

For cutoff J>=0 the discarded character tail is bounded uniformly by

    T_J=sum_(n>J) a_n <= sum_(n>J) (n+1)^2 x^n
       <= C (J+2)^2 16^(-J-1).

The finite kernel G_J (including the constant) remains positive with the same 1/2 and 3/2 bounds. Its normalized density differs from that of G by at most C T_J pointwise. Together with section 2, for any two separately integrable real internal sources F(L),H(R),

    |Cov_actual(F,H)-Cov_(G_J)(F,H)|
        <= C (T_J+E) E_L|F| E_R|H|.

Indeed the normalized densities are bounded above by a universal constant, their pointwise differences are at most C(T_J+E), and expanding the covariance and its two marginal means uses only product absolute L1 moments. This does not assert uniform L1 budgets for the running-normalized complete signed stress source on modified pages. In particular a fixed cutoff followed by refinement with a polynomial raw source envelope need not suffice; the explicitly exponential tail permits a logarithmically growing J if such an envelope is supplied. No angular reconstruction of arbitrary ambient states is assumed.

There is also an exact connected response formula for the comparison law, without an unjustified substitution of product means for coupled means. Define for n>=0

    u_n=E_L phi_n(l), v_n=E_R phi_n(r),
    f_n=Cov_L(F,phi_n(l)), h_n=Cov_R(H,phi_n(r)).

Put a_0=1 and Z_G=sum_n a_n u_n v_n. Since f_0=h_0=0,

    Cov_G(F,H)= (sum_(n>=1) a_n f_n h_n)/Z_G
      - (sum_(n>=1) a_n f_n v_n)(sum_(n>=1) a_n u_n h_n)/Z_G^2.

The expression follows by centering initially in the product law and then subtracting the two actual coupled mean shifts. For the stated k>=4 beta range, Cauchy–Schwarz gives

    |Cov_G(F,H)|
      <= (1/Z_G+S/Z_G^2)
           sqrt[(sum a_n f_n^2)(sum a_n h_n^2)]
      <= 4 sqrt[(sum a_n f_n^2)(sum a_n h_n^2)].

All sums start at n=1. The same formula and bound apply after truncation. Thus on this restricted fully activated pair, controlling the actual internal source-weighted rectangle-character responses would be sufficient; no bound on the exterior global heat trace appears. The kernel is a nonnegative density and a separable expansion with positive coefficients, but a nonzero covariance of generic sources is not automatic.

## 4. Nonperturbative averaged witness, not just an infinitesimal Hessian

Use mirrored identical side blocks with matching internal histories and rectangular test F=H=phi_1. Under mu_G both means have the same value m. Absolute convergence gives the positive identity

    Cov_G(F,F') = Z_G^(-1) sum_(n>=0) a_n
                       (E_L[(F-m) phi_n])^2.

Keeping n=0,1 and minimizing the resulting quadratic over m, with mu=E_L F and V=Var_L(F), gives

    Cov_G(F,F') >= a_1 V^2/[Z_G(1+a_1 mu^2)].

Indeed the two retained terms are (mu-m)^2+a_1(V+mu(mu-m))^2, whose minimum is a_1 V^2/(1+a_1 mu^2). Choose k=ceil(4 beta), c=d=beta and N>=2k. The rectangle is nonwrapping and traverses distinct links, so conditioning on all but one endpoint spatial link makes F a unit linear component in that link's true conditional Wilson law. The radial/transverse covariance argument in the preceding independently checked [averaged witness](2026-12-03-wilson-thermal-neutral-interface-covariance-hessian.md) gives V>=c_0/(1+beta)^2, independent of side volume; it applies to the larger rectangle as well because its remaining ordered product is a fixed unit quaternion. The conditional staple field still has length at most 6 beta.

The fundamental eigenvalue kappa_1(beta)=E_beta Re U is monotone positive for beta>=1 and 1-kappa_1(beta)<=C/beta by the elementary radial cap estimate (y=1-Re U). For example for large beta use log kappa_1>=-2C/beta; on a compact remaining beta interval use monotonicity and positivity. Hence a_1=4 kappa_1(beta)^(2(k+1)) has an absolute positive lower bound for k=ceil(4 beta). With Z_G<=3/2 and |mu|<=1, this yields

    Cov_G(F,F') >= c/(1+beta)^4.

Section 2 transfers it to the actual two-slice full-strength restored Wilson path law up to O(E), since |F|<=1. On the declared logarithmic-running fixed-physical-period pages E=o((1+beta)^(-4)); eventually the true connected covariance is at least c'/(1+beta)^4. At this scale the physical time extent a k tends to zero, and these are unrenormalized microscopic rectangle witnesses. This is not a continuum physical covariance lower bound, not a statement about all neutral channels, and not a massless-state or mass-gap result. It is a nonperturbative two-pulse obstruction to treating the winding charge tail as a uniform small neutral-coupling estimate.

## 5. Executed reproducibility checks

Python 3 standard library only; exact rational arithmetic. These test the Haar algebra (types 0,1,2) and the covariance/truncation identities on finite positive synthetic laws, not a numerical 4D Wilson integration or all-order continuum verification.

```python
from fractions import Fraction as Q
from itertools import product
from math import prod

def mul(a,b):
    x,y,z,w=a; A,B,C,D=b
    return (x*A-y*B-z*C-w*D,x*B+y*A+z*D-w*C,x*C-y*D+z*A+w*B,x*D+y*C-z*B+w*A)
def conj(a):return (a[0],-a[1],-a[2],-a[3])
def sc(a):return a[0]
def mark(L,R,x,y):return sc(mul(mul(mul(L,y),conj(R)),conj(x)))
def ch(n,x):
    if n==0:return Q(1)
    a,b=Q(1),2*x
    for _ in range(1,n): a,b=b,2*x*b-a
    return b
axes=[tuple(Q(s*int(i==j)) for i in range(4)) for j in range(4) for s in (-1,1)]
vertices=axes+[tuple(Q(s,2) for s in ss) for ss in product((-1,1),repeat=4)]
moments=0
for p in product(range(5),repeat=4):
    if sum(p)>4:continue
    val=sum(prod(xi**pi for xi,pi in zip(x,p)) for x in vertices)/24
    if any(pi%2 for pi in p): expected=Q(0)
    else:
        d=sum(p)//2
        expected=Q(prod(prod(range(1,pi,2)) for pi in p),prod(4+2*j for j in range(d)))
    assert val==expected
    moments+=1
U=vertices+[(Q(3,5),Q(4,5),Q(0),Q(0)),(Q(5,13),Q(0),Q(12,13),Q(0))]
checks=0
for seed in range(24):
    L0,L1,R0,R1=[U[(seed*k+c)%len(U)] for k,c in [(1,1),(3,8),(5,11),(7,25)]]
    a=sc(mul(conj(L0),L1)); b=sc(mul(conj(R0),R1))
    acc=[[Q(0) for _ in range(3)] for _ in range(3)]
    for x,y in product(vertices,repeat=2):
        w0=mark(L0,R0,x,y); w1=mark(L1,R1,x,y)
        u=[ch(n,w0) for n in range(3)]; v=[ch(n,w1) for n in range(3)]
        for n,m in product(range(3),repeat=2):acc[n][m]+=u[n]*v[m]
    for n,m in product(range(3),repeat=2):
        expected=ch(n,a)*ch(n,b)/((n+1)**2) if n==m else Q(0)
        assert acc[n][m]/576==expected
        checks+=1
print('exact Haar cubature monomials:',moments)
print('exact two-character Haar identities:',checks)

checks=0
for seed,z in product(range(30),(Q(1,32),Q(1,16),Q(1,8))):
    xs=[Q(-1),Q(-1,2),Q(0),Q(1,2),Q(1)]
    raw=[1+((seed+2)*(i+3))%13 for i in range(5)]
    p=[Q(t,sum(raw)) for t in raw]
    a=[Q(1),4*z,9*z*z,16*z**3]
    phi=[[ch(n,x)/(n+1) for x in xs] for n in range(len(a))]
    G=[[sum(a[n]*phi[n][i]*phi[n][j] for n in range(len(a))) for j in range(5)] for i in range(5)]
    assert min(min(row) for row in G)>0
    Z=sum(p[i]*p[j]*G[i][j] for i,j in product(range(5),repeat=2))
    P=[[p[i]*p[j]*G[i][j]/Z for j in range(5)] for i in range(5)]
    m=sum(P[i][j]*xs[i] for i,j in product(range(5),repeat=2))
    cov=sum(P[i][j]*(xs[i]-m)*(xs[j]-m) for i,j in product(range(5),repeat=2))
    gram=sum(a[n]*sum(p[i]*(xs[i]-m)*phi[n][i] for i in range(5))**2 for n in range(len(a)))/Z
    mu=sum(p[i]*xs[i] for i in range(5)); var=sum(p[i]*(xs[i]-mu)**2 for i in range(5))
    assert cov==gram and cov>=a[1]*var**2/(Z*(1+a[1]*mu**2))>=0
    checks+=1
print('exact normalized mirror covariance and lower-bound cases:',checks)

checks=0
for seed,z in product(range(30),(Q(1,64),Q(1,32),Q(1,16))):
    xs=[Q(-1),Q(-1,2),Q(0),Q(1,2),Q(1)]
    raw=[1+((seed+2)*(i+3))%13 for i in range(5)]
    raw2=[1+((seed+3)*(i+5))%17 for i in range(5)]
    p=[Q(t,sum(raw)) for t in raw]; q=[Q(t,sum(raw2)) for t in raw2]
    F=[Q((i*seed+2*i*i)%11-5,3) for i in range(5)]
    H=[Q((i*(seed+1)+i*i)%13-6,4) for i in range(5)]
    a=[Q(1),4*z,9*z*z,16*z**3,25*z**4]
    phi=[[ch(n,x)/(n+1) for x in xs] for n in range(len(a))]
    u=[sum(p[i]*w[i] for i in range(5)) for w in phi]
    v=[sum(q[i]*w[i] for i in range(5)) for w in phi]
    f0=sum(p[i]*F[i] for i in range(5)); h0=sum(q[i]*H[i] for i in range(5))
    f=[sum(p[i]*(F[i]-f0)*w[i] for i in range(5)) for w in phi]
    h=[sum(q[i]*(H[i]-h0)*w[i] for i in range(5)) for w in phi]
    assert sum(a[1:])<=Q(1,2)
    def actual(cut):
        W=[[p[i]*q[j]*sum(a[n]*phi[n][i]*phi[n][j] for n in range(cut+1)) for j in range(5)] for i in range(5)]
        Z=sum(sum(row) for row in W)
        m=sum(W[i][j]*F[i] for i,j in product(range(5),repeat=2))/Z
        b=sum(W[i][j]*H[j] for i,j in product(range(5),repeat=2))/Z
        cov=sum(W[i][j]*(F[i]-m)*(H[j]-b) for i,j in product(range(5),repeat=2))/Z
        pred=sum(a[n]*f[n]*h[n] for n in range(1,cut+1))/Z-sum(a[n]*f[n]*v[n] for n in range(1,cut+1))*sum(a[n]*u[n]*h[n] for n in range(1,cut+1))/Z**2
        assert cov==pred and Z==sum(a[n]*u[n]*v[n] for n in range(cut+1))
        assert cov**2<=16*sum(a[n]*f[n]**2 for n in range(1,cut+1))*sum(a[n]*h[n]**2 for n in range(1,cut+1))
        return cov
    cv=actual(4)
    for j in range(4):
        trunc=actual(j); tail=sum(a[j+1:]); L=sum(p[i]*abs(F[i]) for i in range(5)); R=sum(q[i]*abs(H[i]) for i in range(5))
        assert abs(cv-trunc)<=64*tail*L*R
        checks+=1
print('exact asymmetric covariance and truncation cases:',checks)
```

Observed output from the local fixture (equivalent variable names in the last loop):

    exact Haar cubature monomials: 70
    exact two-character Haar identities: 216
    exact normalized mirror covariance and lower-bound cases: 90
    exact asymmetric covariance and truncation cases: 360

Total 736 cases passed. No independent referee of this new derivation has yet been obtained.

## Disposition and next test

The actual two-slice restored neutral interaction now has a nonperturbative finite-character reduction with controlled periodic winding error and an averaged microscopic full-selected-strength witness. The result does not control the complete physical signed source or consecutive full activation at every time. Repeated returns can couple through common internal histories and invalidate multiplying two-pulse comparison bounds. The next decisive research question is whether the same character compression can be made into a connected return expansion on arbitrary time bands with a uniform source-weighted summation budget, or whether a genuinely nonperturbative alternative is required. Do not count this modified model as the homogeneous Wilson theory. Preserve the concurrent writer's authoritative register and receipt, frozen manuscript, operating guide, scheduler and main; additive evidence only pending internal review. No Phase 15, external outreach, publication or priority certification.
