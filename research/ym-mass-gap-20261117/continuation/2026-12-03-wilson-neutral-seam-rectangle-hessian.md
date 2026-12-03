# The first closed neutral Wilson seam return is a coupled temporal-rectangle Hessian

December 3, 2026 UTC. Track A / C,D1. Base `a293f0d5558cc117f0d8536bb78cc0d3713cc53c`. This is an exact second-order conditional path calculation with a finite-period error, not a full activation expansion or a mass-gap estimate. It extends the [actual interface parity](2026-12-03-actual-wilson-interface-activation-parity.md), [charged-period tail](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md) and [source-local posterior](2026-12-03-native-three-time-bridge-posterior-and-charged-sector.md). No originality or priority claim for the elementary Haar and kinetic identities.

## 1. Actual conditional crossing paths

Use the exact finite-regulator Wilson interface from the cited reports. All crossing spatial plaquettes have zero magnetic activation at the reference point; the temporal crossing kinetic terms and both fully interacting internal blocks are kept. Condition on the entire internal spatial and temporal link histories L,R. Each crossing edge is then an independent SU(2) central convolution path with endpoint twists, as proved in the charged-period report. In probability Haar normalization its one-step convolution has constant eigenvalue 1, fundamental eigenvalue kappa=I_2(beta)/I_1(beta), and type-n eigenvalue kappa_n=I_(n+1)(beta)/I_1(beta). Put r=(1+3/(2 beta))^(-1). The exact character expansion implies the uniform pointwise bound

    |K^m(x,y)-1| <= epsilon_m = (1+r^m)/(1-r^m)^3 - 1

for positive integer m, since kappa_n<=r^n and |chi_n|<=n+1. Endpoint gauge twists preserve this bound. Take a full period N>=4 and epsilon_floor(N/2)<=1/4.

Let p be a nonwrapping elementary crossing plaquette with distinct crossing edges x,y and parallel internal links L_p,R_p, oriented so that its mark is W_p=Re Tr(L_p y R_p^(-1) x^(-1))/2. For times s,t, choose the shorter circular time arc of d=min(|s-t|,N-|s-t|) steps (choose either in a tie). Temporal parallel transport the two internal links at the later end back into the earlier endpoint frames, using the actual conditioned internal temporal links. Let ell_p(s,t), rho_p(s,t) denote the resulting normalized real traces of the left and right temporal rectangles (scalar parts of L_s^(-1)L_t^transported and R_s^(-1)R_t^transported). They are gauge invariant, real in [-1,1], and equal 1 at d=0. No flat-field approximation of the internal histories has been made.

Remove the long complementary arc of the two crossing paths by replacing its kernels by their constant terms **only in this comparison integral**. The resulting probability reference has independent Haar initial crossing links and genuine K^d transitions. For d=0 use the diagonal same-time measure. In the transported frames, W_p is fundamental in each crossing variable, so the conditional expectation of the later W_p given both earlier crossing variables is kappa^(2d) times W_p evaluated with the transported later internal links and the earlier crossing variables.

Haar orthogonality now gives the explicit closed return. Writing sc for quaternion scalar part and X,Y for the two initial independent Haar variables,

    integral sc(L_s Y R_s^(-1) X^(-1))
             sc(L_t Y R_t^(-1) X^(-1)) dX dY
      = (1/4) sc(L_s^(-1)L_t) sc(R_s^(-1)R_t).

Indeed the X integral is one fourth of the Euclidean dot product of the two unit quaternions L_s Y R_s^(-1), L_t Y R_t^(-1). In the remaining Y integral the conjugation Haar average of a quaternion is its scalar part. This argument is exact for arbitrary internal links and noncommuting holonomies.

For each crossing path the ratio of the true conditional two-endpoint law to this reference lies between (1-epsilon)/(1+epsilon) and its reciprocal, epsilon=epsilon_(N-d), because the omitted kernel and its normalizer both obey the same uniform bound. For two independent crossing paths the product ratio differs from 1 by at most 4epsilon/(1-epsilon)^2 <=8epsilon. Since |W_p(s)W_p(t)|<=1, we obtain the following uniform conditional estimate on actual Wilson paths:

    | E_0[W_p(s) W_p(t) | L,R]
           - (kappa^(2d)/4) ell_p(s,t) rho_p(s,t) |
      <= 8 epsilon_(N-d).

Whole-trajectory center flips make each first moment zero, and products between distinct crossing-face masks vanish identically even with the internal histories fixed. Thus distinct masks have no mixed second derivative. No global bulk heat-trace bound is needed for this estimate.

## 2. The induced neutral coupling in the internal effective action

Activate one face p with relative strength u at every time. Integrate the crossing paths conditionally, retaining the true original period and both full internal actions. The conditional change of internal log density, before its global normalization, is

    G_u(L,R)=log E_0[exp(beta u sum_s W_p(s)) | L,R].
    G'_0=0,
    H_p=G''_0=beta^2 sum_(s,t) E_0[W_p(s)W_p(t)|L,R].

At a finite regulator differentiation is justified by boundedness of the finite face sum. Normalizing the full internal density subtracts a global scalar from the Hessian, which will cancel from all mixed contrasts below. Consequently

    H_p = (beta^2/4) sum_(s,t) kappa^(2d) ell_p(s,t) rho_p(s,t) + E_p,
    |E_p| <= 8 beta^2 N^2 epsilon_floor(N/2).

Set U_p=1-ell_p and V_p=1-rho_p. The main term is the sum of a constant, left-only and right-only corrections, and the **mixed positive roughness product**

    (beta^2/4) sum_(s,t) kappa^(2d) U_p(s,t) V_p(s,t).

The latter is the surviving neutral return, not an unclosed charged line. Its main coefficient sum is bounded by C N beta^3 for beta>=1, using sum_(s,t) kappa^(2d) <= N[1+2 kappa^2/(1-kappa^2)] and kappa<=r. The period error is superpolynomial at fixed physical period N proportional to 1/a and beta=O(log(1/a)); the main term need not be small. If several distinct masks are activated along a direction with coefficients c_p, sum these same-face Hessians with weights c_p^2; the conditional parity rule removes all distinct-face cross terms at this order.

Under the independent reference internal block path laws mu_L tensor mu_R from the zero-seam construction, apply the two commuting mean-removal projections to H_p. This yields

    (H_p)_centered =
      (beta^2/4) sum_(s,t) kappa^(2d)
         [U_p(s,t)-E_L U_p(s,t)] [V_p(s,t)-E_R V_p(s,t)]
      + (E_p)_centered.

The error in this product-law L2 norm is at most 8 beta^2 N^2 epsilon_floor(N/2) by orthogonal projection contraction. This is an explicit interacting neutral-channel target: bound the covariance of the signed left source with its temporal rectangles and the corresponding right response. One must not replace it by the probability that a crossing charge persists around the entire period.

More precisely take two real bounded internal tests F(L), J(R), centered under their respective independent reference laws. The identity for the mixed source contraction is

    E_product[F J H_p] =
      (beta^2/4) sum_(s,t) kappa^(2d)
         E_L[F U_p(s,t)] E_R[J V_p(s,t)] + error,

where |error|<=8 beta^2 N^2 epsilon_floor(N/2) E_L|F| E_R|J|. The product-law centering kills each self-energy term. This is not an assertion of physical boundedness of a running-normalized native source. Its actual absolute signed test budgets must be supplied if this contraction is used.

To relate to the true normalized Wilson law at zero activation, let M be the number of crossing edges and delta=exp(3 M epsilon_N)-1 <=1, using the charged-period report's density comparison. With h=beta^2 N^2, |H_p|<=h. If F,J are product-centered, differentiating the true connected covariance at u=0 gives exactly

    d^2/du^2 Cov_u(F,J)|_0
       = Cov_0((F-E_0 F)(J-E_0 J),H_p).

The first derivatives of all internal expectations vanish. The difference of this expression from E_product[F J H_p] is at most 10 delta h E_L|F| E_R|J|: density replacement and covariance centering cost at most 2 delta h E|F|E|J|, and the two remaining mean-removal terms cost at most 4 delta(1+delta) h E|F|E|J|. Thus the explicit product of left/right rectangle responses describes the true infinitesimal connected cross response up to controlled winding/normalization errors. This is a local-source statement at the reference seam, not a bound on the full-activation covariance.

## 3. Adversarial check: the neutral coefficient is not uniformly negligible

A four-history mixed difference cancels any purely left/right functions and any global normalization. Choose internal temporal transport identity, left and right base internal links identically 1, and alternative histories with the relevant internal link equal to (-1)^s on both sides, on an even period N. These are permissible compact link histories; all other variables can be fixed. They are not typical histories and the example makes no statement about their thermal probability.

For the mixed difference H_p(L1,R1)-H_p(L1,R0)-H_p(L0,R1)+H_p(L0,R0), the main term is precisely the weighted product U_p V_p, with both deficits 2 at odd d and zero at even d. Already the 2N ordered nearest-time pairs give a lower bound 2 N beta^2 kappa^2. The error is at most 32 beta^2 N^2 epsilon_floor(N/2). At fixed beta>0 and sufficiently large even N this is strictly positive. At beta>=1 the fundamental coefficient is bounded below by its positive value at beta=1: it is the expectation of the scalar part under the tilted Haar law, whose derivative is the variance. The same lower comparison holds along beta=O(log(1/a)), N proportional to 1/a on its fine tail. The histories may be exponentially rare; continuity gives nearby allowable histories, not a typical or averaged lower bound.

Therefore the neutral effective Hessian is genuinely nonseparable, and a uniform claim that every neutral return is suppressed like the winding charged tail is false. This is stronger than merely observing that the sector upper bound is inconclusive. At finite regulator the nonzero mixed derivative also forbids exact factorization throughout a neighborhood of zero activation. It says nothing about a regulator-uniform radius of analyticity, the complete t=1 interaction, or survival of a massless state.

## 4. Reproducibility

The following Python 3 standard-library fixture was executed locally. The first loop is exact SU(2) Haar integration for the indicated degree: the eight signed coordinate axes integrate linear and quadratic polynomials on S^3 exactly. It includes rational noncommuting unit quaternions. The second loop uses a positive Q8 refresh comparator with explicit twists; it checks the finite-period comparison algebra, not a numerical evaluation of the Wilson Bessel kernel. The third checks the mixed-history cancellation and sign. Analytic derivations above, not the fixtures, justify the actual Wilson estimates.

```python
from fractions import Fraction as F
from itertools import product
from math import prod

def qmul(a,b):
    a0,a1,a2,a3=a; b0,b1,b2,b3=b
    return (a0*b0-a1*b1-a2*b2-a3*b3,
            a0*b1+a1*b0+a2*b3-a3*b2,
            a0*b2-a1*b3+a2*b0+a3*b1,
            a0*b3+a1*b2-a2*b1+a3*b0)
def inv(a): return (a[0],-a[1],-a[2],-a[3])
def sc(a): return a[0]
def qprod(*xs):
    z=(1,0,0,0)
    for x in xs:z=qmul(z,x)
    return z
def W(L,R,x,y): return sc(qprod(L,y,inv(R),inv(x)))
Q=[tuple(s*int(i==j) for i in range(4)) for j in range(4) for s in [-1,1]]
U=Q+[(F(1,2),F(1,2),F(1,2),F(1,2)),(F(3,5),0,F(4,5),0),(0,F(5,13),0,F(12,13))]
checks=0
for i,j,k in product(range(len(U)), repeat=3):
    L0,L1,R0,R1=U[i],U[j],U[k],U[(i*3+j*5+k*7)%len(U)]
    direct=sum(W(L0,R0,x,y)*W(L1,R1,x,y) for x,y in product(Q,repeat=2))/F(len(Q)**2)
    pred=F(1,4)*sc(qmul(inv(L0),L1))*sc(qmul(inv(R0),R1))
    assert direct==pred
    checks+=1
print('exact SU(2) Haar second-moment cases:',checks)

Nq=len(Q); I=(1,0,0,0)
def K(x,y,k,d): return k**d*int(x==y)+(1-k**d)/Nq
def twist(x,h,g): return qprod(h,x,inv(g))
checks=0
for N,d,k,seed in product([6,8,12],[0,1,2,3],[F(1,4),F(1,2),F(3,4)],range(4)):
    if d>N//2:continue
    eps=(Nq-1)*k**(N-d)
    if eps>F(1,4):continue
    hs=[Q[(seed+z)%Nq] for z in [1,2,3,4]]
    L0,L1,R0,R1=[U[(seed*3+z)%len(U)] for z in [1,3,5,7]]
    def law(h,g):
        w={(x,y):K(x,y,k,d)*K(y,twist(x,h,g),k,N-d)/Nq*Nq for x,y in product(Q,repeat=2)}
        Z=sum(w.values());return {pair:v/Z for pair,v in w.items()}
    A,B=law(*hs[:2]),law(*hs[2:]); base=k**(2*d)*F(1,4)*sc(qmul(inv(L0),L1))*sc(qmul(inv(R0),R1))
    obs=sum(a*b*W(L0,R0,x0,y0)*W(L1,R1,x1,y1) for (x0,x1),a in A.items() for (y0,y1),b in B.items())
    assert abs(obs-base)<=8*eps
    checks+=1
print('exact twisted finite-group comparator cases:',checks)

checks=0
for N,k,seed in product([4,6,8,10],[F(1,4),F(1,2),F(3,4)],range(8)):
    left=[[(1 if h==0 else (-1)**((s+seed)//(1+seed%3))) for s in range(N)] for h in [0,1]]
    right=[[(1 if h==0 else (-1)**((s+2*seed)//(1+(seed+1)%3))) for s in range(N)] for h in [0,1]]
    def L(i,s,t):return left[i][s]*left[i][t]
    def R(i,s,t):return right[i][s]*right[i][t]
    def wt(s,t):return k**(2*min(abs(s-t),N-abs(s-t)))/4
    H=lambda i,j:sum(wt(s,t)*L(i,s,t)*R(j,s,t) for s,t in product(range(N),repeat=2))
    mixed=H(1,1)-H(1,0)-H(0,1)+H(0,0)
    expect=sum(wt(s,t)*(1-L(1,s,t))*(1-R(1,s,t)) for s,t in product(range(N),repeat=2))
    assert mixed==expect and mixed>=0
    checks+=1
print('exact mixed-history contrast cases:',checks)
```

Observed output:

    exact SU(2) Haar second-moment cases: 1331
    exact twisted finite-group comparator cases: 92
    exact mixed-history contrast cases: 96

Total 1519 passed exact arithmetic cases. No independent referee has yet checked the new argument. No full interacting finite-volume integration, physical continuum numerical experiment, or originality certification was performed.

## Disposition

Actual conditional second-order neutral seam response with explicit left/right gauge-invariant rectangle coefficient and quantified original-period winding error. Nonseparability falsifies a uniform charged-tail-only neutral bound, but does not show that the typical source-weighted response fails. Do not use the O(N beta^3) bound as a smallness estimate, or extrapolate the Taylor Hessian to full activation. Next test: bound the physically normalized source's connected temporal-rectangle response using the true internal interacting law, at matched physical separations; price the weighted sum and then obtain a justified nonzero/full-activation comparison or change mechanism. Preserve the frozen manuscript, authoritative register and Calvin receipt until this additive note is internally reviewed. No changes to main, production, scheduler or Phase 15.
