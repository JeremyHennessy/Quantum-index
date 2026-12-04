# Localizing the actual retained Wilson temporal mean at arbitrary prescribed mesh precision

December 4, 2026 UTC. Track A C/D1. Base `51589a79afae8808099f38d508fd6789636dc3dd`. This follows [full-strength temporal score innovations](2026-12-04-full-strength-wilson-temporal-score-innovation.md), [staple-orbit projection](2026-12-04-full-wilson-staple-orbit-score.md) and the independent [axial angular control](2026-12-04-full-wilson-axial-angular-screening.md). The remaining retained mean depends on the true exterior. Instead of assuming it is small, we construct a short-window, explicitly evaluable exterior function that approximates it in the actual Wilson measure. This is a localization result for a specified original plaquette score, not a bound on the spatial or temporal covariance of the retained exterior fields. The proof uses the established two-copy exchange representation and classical positive polynomial quadrature; no priority claim for those methods or independent referee of the new derivation.

## 1. Geometry and actual versus auxiliary measures

Use the exact fully activated periodic SU(2) Wilson law on nonaliasing compatible pages of [the marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times), beta>=1, with bounded log(2+beta)/N. Select one complete spatial-link trajectory X_t, t modulo N, and retain every other link E. The exact conditional density is proportional to

    prod_t exp(beta X_t dot S_t) prod_t exp(beta X_t dot O_t X_(t+1)),

where |S_t|<=4 is the sum of the four actual spatial staples, and O_t is the genuine orthogonal quaternion map supplied by the temporal connectors. At the original time t let W_t be the normalized real trace of a specified incident spatial plaquette and H_t=beta(1-W_t). It is a degree-one real polynomial in X_t once its actual side staples are given. Each time has a distinct reference spatial plaquette with fixed unit target A_t determined by E. It need not be the marked face. The earlier marked-action theorem implies ||H_t||_r<=C_r for every fixed finite r in the actual law.

For an integer R>=1 with 2R+3<=N, select the nonwrapping circular segment I=[t-R,t+R] (use indices modulo N) containing the center and its two endpoint vertices. Fix the true exterior of this segment, denoted Eplus, which contains E and the remaining original trajectory variables, including the two just-outside endpoint values. The true segment density is the product of its own one-body factors and internal nearest-neighbor factors, times exactly two boundary factors. The latter are of the form exp(beta times an inner product of unit quaternions). No exterior variable has been resampled.

Define an auxiliary free segment by omitting ONLY those two endpoint factors in the conditional integration, with all original side fields and internal connectors unchanged. Define

    h_R(E)=E_free[H_t],       w_R(E)=1-h_R(E)/beta.

This is a deterministic gauge-invariant function of the original side fields in the segment, the temporal connectors on its internal edges, and the mark at t. It requires neither the true marginal of the two just-outside endpoints nor the law of the rest of the periodic trajectory. It is not a change to the original Wilson probability used to measure the error. In particular no partition ratio from a different physical ensemble is substituted for the original normalization.

For fixed Eplus, the ratio of the auxiliary free segment density to the true conditional segment density lies in [exp(-4 beta),exp(4 beta)]. Indeed the product of the two boundary factors lies in [exp(-2 beta),exp(2 beta)] everywhere and its average under the free segment has the same bounds. Division by this product gives exactly the asserted comparison of normalized densities. This is a worst-case endpoint price only, independent of the number of interior sites and the total volume.

## 2. Two-copy localization under the actual exterior law

Given Eplus, draw X in the segment from its genuine conditional law and Y independently from the free law. For each internal edge e=(i,i+1) use the exact swap-bond expansion of the cited forest and periodic-cycle reports:

    Delta_e=(X_i-Y_i) dot O_i (X_(i+1)-Y_(i+1)),
    p_e=1-exp(-beta Delta_e) if Delta_e>0, else 0.

Bond choices are independent conditional on the ordered pair. The product of one-body factors is invariant under swapping X_i,Y_i. The internal two-copy edge expansion has an invariant minimum-energy term and an active term requiring the same relative copy ordering. The only unequal single-copy factors are at the two end vertices of I. Consequently swapping the entire active component containing t preserves the joint density if it does NOT meet either end vertex. The two outside endpoint values are kept fixed. Normalizers depend only on the retained data, not on the configuration being swapped.

Let A be the event that t connects to one of the two end vertices of I. The exact conditional cancellation is

    E[H_t|Eplus] - h_R(E)
       = E_hybrid[(H_t(X)-H_t(Y)) 1_A | Eplus].

The integrand can have either sign. It is the disconnected contribution that vanishes, not the entire hybrid response.

We can compare this hybrid experiment to the genuine experiment with BOTH replicas drawn from the true segment law given Eplus. Its augmented measure including the same conditional bond choices dominates the hybrid measure up to exp(4 beta). After averaging Eplus with its actual original marginal, each full replica of the genuine experiment has the original Wilson law. Its two copies need not be independent after averaging Eplus. Reference targets A_i are common, since they are retained. For every internal simple arc of ell edges the argument of the cited periodic-cycle result applies verbatim: |beta Delta_e/2| is bounded by the sum at its two vertices of the scaled actual reference-face prices in both replicas. Cauchy-Schwarz across the two replica marginals and the original marked-action theorem give an exponential moment for the sum over any specified simple arc bounded by exp(C(ell+1)). At a sufficiently large fixed threshold K the probability of at least half the arc edges above K is <=exp(-ell); otherwise independent conditional bond choices give (1-exp(-2K))^(ell/2). Thus for some c>0 independent of beta, R, N and surrounding volume on the admitted pages,

    Pr_genuine(A) <= min(1,4 exp(-c R)).

There are exactly two candidate arcs in the segment, each of length R. The additional free-versus-true comparison cost is at the endpoint densities, not per site. All probability statements in this line are under the genuine averaged two-replica experiment, NOT under arbitrary deterministic exteriors. Constants may be very poor.

For fixed 1<=p<infinity, apply conditional Jensen to the signed difference identity, use the density comparison once, then Hölder under the genuine experiment:

    || E[H_t|Eplus]-h_R(E) ||_p^p
       <= exp(4 beta) E_genuine[|H_t(X)-H_t(Y)|^p 1_A]
       <= exp(4 beta) ||H_t(X)-H_t(Y)||_(2p)^p Pr_genuine(A)^(1/2).

Thus, with constants depending on p and the admitted moment budget,

    || E[H_t|Eplus]-h_R(E) ||_p
         <= C_p exp[(4 beta-c R/2)/p].                    (1)

Since h_R is E-measurable, conditional expectation given E gives the same bound for ||E[H_t|E]-h_R(E)||_p. In unscaled original trace units this is

    || E[W_t|E]-w_R(E) ||_p <= (C_p/beta) exp[(4 beta-c R/2)/p].   (2)

No small-staple denominator, arbitrary uniform pinned exterior, spectral gap, independence of side fields, or suppression of the retained mean itself was used. In particular (1) supplies fixed thermal-scale L^p bounds for h_R when the error is bounded. The same bound applies to a sum of finitely many incident marks at the central time by linearity.

## 3. Physical clock and original signed source comparison

Suppose beta<=C_beta log(1/a) on an ordered fixed positive physical period page, with the marked-action hypotheses. For fixed p and any desired mesh power q>0, choose

    R >= (2/c)[4 beta + p q log(1/a)].

One may round up and increase the constant to absorb uniform multiplicative factors. Then R=O(log(1/a)) and eventually 2R+3<=N since N is of order 1/a on such a page. Error (1) is O(a^q), (2) is O(a^q/beta). The physical window size aR tends to zero. This conclusion uses no special numerical slope of the logarithmic clock. It is not a uniform statement about arbitrary simultaneous mesh and volume paths.

There is a useful source comparison directly in the original Wilson measure. Let F be a real centered gauge-invariant signed observable wholly outside I, with its unchanged physical normalization, and choose a geometric reflection so that all dependencies of the segment conditional integration (including the two true endpoints, the side fields and the mark) are in the opposite open half from F. The actual conditional expectation E[H_t|Eplus] depends only on these local dependencies. Even if Eplus contains distant links, it does not depend on their values beyond this action/mark neighborhood. The exact original pairing and reflection Cauchy-Schwarz give

    |E[F(H_t-h_R)]|
       <= sqrt(E[F theta F]) || E[H_t|Eplus]-h_R ||_2
       <= C sqrt(E[F theta F]) exp[(4 beta-c R/2)/2].       (3)

One can choose a spatial reflection if all tested geometry has the requisite clearance, or a temporal reflection if the small segment and all source dependencies are separated by its open halves. The latter does not require F to avoid the whole periodic trajectory, only the selected segment and its designated half. A running source requires a genuinely qualified separated reflected budget; no uniform coincident variance is invoked. For a deterministic weighted sum of original plaquette marks, add the individual inequalities with the absolute coefficient sum; each must have the stated separation. On a fixed physical page polynomially many such tests, polynomial coefficient bounds, and polynomial reflected budgets can be paid by increasing q. This is an approximation error, not an upper bound on E[F h_R].

For a fixed number of probes with disjoint nonadjacent windows, condition on the complement of their union. The exact conditional law is a product over those windows, because no original pair edge joins them. Their joint conditional product is the product of their true conditional means. Applying (1) separately to each window in the original law, telescoping and using fixed higher L^p budgets proves the same arbitrarily prescribed mesh power for the joint product compared to the product of their free-window approximants, at fixed number of factors. The argument uses true conditional moments and the L^r bounds of h_R established above, not a product assumption on the retained fields. Neither this extension nor (3) licenses iteration after integrating interacting exterior layers. The uniform sum of all four spatial marks is covered, without relying on a directional label orbit; the coherent covariance of their retained local function remains unresolved.

## 4. A positive, polynomial-cost quadrature for the auxiliary local function

Unlike the full periodic conditional mean, the free-segment ratio is an open one-dimensional chain with O(log(1/a)) sites at the required precision. The following gives a constructive deterministic quadrature, in exact real arithmetic with exact node/weight evaluation; a machine finite-precision error analysis is not supplied.

At each site the one-body exponent has modulus <=4 beta and each internal bond exponent has modulus <=beta. Replace each exponential temporarily, solely for the error proof, by its degree-k Taylor polynomial P_k. For every scalar x with |x|<=4 beta,

    |P_k(x)-exp(x)|/exp(x)
       <= exp(8 beta) (4 beta)^(k+1)/(k+1)!.

For target relative factor tolerance delta choose k+1>=8 e beta and k+1>= [8 beta+log(1/delta)]/log 2; the elementary factorial lower bound makes the right side <=delta. For delta<1 the approximant is strictly positive on the whole domain. A segment of L=2R+1 sites has 2L-1 factors. The product comparison holds pointwise with factors (1+-delta)^(2L-1). Use delta=epsilon/(20 L) for 0<epsilon<=1/2. Then both the exact continuum and any positive quadrature integrals of the original and polynomial products have relative differences O(epsilon), with universal constants. Signed marks are compared in absolute value against their own suprema, and ratios use the original positive partition; equivalently, likelihood ratios between the normalized measures stay within 1+O(epsilon) and its reciprocal.

A polynomial in the four coordinates of each unit quaternion has individual-site degree at most D=3k+d0 after multiplying the truncated factors and a mark of fixed per-site degree d0. The maximum count three comes from one field and two pair factors. Use the standard Hopf coordinates on probability Haar S^3:

    X=(sqrt(u) cos(theta), sqrt(u) sin(theta),
       sqrt(1-u) cos(phi), sqrt(1-u) sin(phi)),

with u uniform on [0,1] and independent uniform theta,phi modulo 2pi. The squared norm of the first coordinate pair is uniform (the two pairs have two Gaussian coordinates each); their angles are independent uniform, which verifies the measure. Take D+1 equally spaced angles for each circle. This integrates exactly every trig monomial of frequency at most D. A monomial with any odd coordinate exponent has zero angular mean; otherwise angular integration leaves a polynomial in u of degree <=floor(D/2). A positive Gauss-Legendre rule on [0,1] with 2n-1>=floor(D/2) therefore gives exact Haar integration of every coordinate polynomial of degree <=D. The tensor site rule has Q=O((D+1)^3) nodes and positive weights summing to one. All product-polynomial numerator and denominator integrations are exact with this site rule, even for noncommuting connector rotations. No sampling of the exterior is involved in the auxiliary integral.

We may evaluate the ORIGINAL exponential factors rather than the Taylor polynomials on these positive quadrature nodes. Comparing continuum and quadrature through their common polynomial integrals gives a normalized mark error <=C epsilon ||mark||_infty. One proof is to use the pointwise product bound for both quadrature and continuum, subtract numerator/denominator ratios separately against the polynomial ratio, and use positivity and the sup bound on each normalized ratio. Thus the error is uniform over all actual retained side fields, including vanishing staple sums.

The positive finite open-chain quadrature can be evaluated by forward/backward messages with Q-by-Q bond matrices and Q-entry field weights; the work is O(L Q²) scalar operations for a single one-site expectation, apart from rule construction and arithmetic precision. No Q^L tensor enumeration is necessary. At logarithmic beta, L=O(log(1/a)), epsilon=a^q with any fixed q, we have k,D=O(log(1/a)) and an arithmetic operation bound O(log(1/a)^7). For the scaled score H_t its finite-regulator supremum is 2 beta, so adjust epsilon to pay that factor. This is a theoretical count for exact arithmetic operations with evaluated scalar weights, not a certified bit-complexity, implemented full-native trace computation, or actual 4D Wilson integration. Positive message rescaling is available to avoid large intermediate numbers but does not itself certify rounding. The retained local function can be evaluated at a given exterior, not averaged over its correlated Wilson distribution by this algorithm.

## 5. Executed verification and limitations

The following fixture was actually run using Python 3, NumPy and SciPy in the research working environment. It verifies the two-copy free-boundary identity by exact rational enumeration of finite-state compact quaternion controls, including rotated bonds and nonuniform fields, and the Hopf polynomial quadrature and message passing by floating-point checks. The analytic localization estimate uses the genuine Wilson marked-action theorem, not a finite-state extrapolation. The numerical cubature checks are consistency tests, not certified finite-precision error enclosures.

```python
from fractions import Fraction as Q
from itertools import product, combinations
from collections import Counter
from math import prod, factorial
import numpy as np
from scipy.special import roots_legendre

U=[(1,0,0,0),(-1,0,0,0),(0,1,0,0),(0,-1,0,0)]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def rot(x,k):
    for _ in range(k%4):x=(-x[1],x[0],x[2],x[3])
    return x

def state_weights(states,n,seed,q):
    xs=list(product(range(len(states)),repeat=n))
    fields=[states[(seed+i)%len(states)] for i in range(n)]
    turns=[(seed+i)%4 if len(states)==4 else 2*((seed+i)%2) for i in range(n-1)]
    w=[q**(sum((1+(seed+i)%4)*dot(states[x[i]],fields[i]) for i in range(n)) +sum(dot(states[x[i]],rot(states[x[i+1]],turns[i])) for i in range(n-1))) for x in xs]
    b=[q**(dot(states[x[0]],states[seed%len(states)])+dot(states[x[-1]],states[(seed+1)%len(states)])) for x in xs]
    z=sum(w); zb=sum(a*b1 for a,b1 in zip(w,b))
    f=[v/z for v in w]; p=[a*b1/zb for a,b1 in zip(w,b)]
    return xs,fields,turns,f,p
counts=Counter()
for n,states in [(3,U),(5,U[:2])]:
    for seed,base in product(range(4),(2,3)):
        q=Q(base); xs,fields,turns,free,true=state_weights(states,n,seed,q); center=n//2
        H=[Q(1-dot(states[x[center]],fields[center])) for x in xs]
        diff=sum((p-f)*v for p,f,v in zip(true,free,H))
        connected=Q(0); disconnected=Q(0); abs_weight=Q(0); true_abs=Q(0)
        for a,x in enumerate(xs):
            assert q**(-4)<=free[a]/true[a]<=q**4;counts['density ratio']+=1
            for b,y in enumerate(xs):
                bonds=[]
                for j in range(n-1):
                    d=dot(sub(states[x[j]],states[y[j]]),rot(sub(states[x[j+1]],states[y[j+1]]),turns[j]))
                    bonds.append(1-q**(-d) if d>0 else Q(0))
                left=prod(bonds[:center]);right=prod(bonds[center:]);event=left+right-left*right
                ev=Q(0)
                for mask in range(1<<(n-1)):
                    active=[bool(mask>>i&1) for i in range(n-1)]
                    if all(active[:center]) or all(active[center:]):
                        ev+=prod(v if bit else 1-v for v,bit in zip(bonds,active))
                assert ev==event;counts['bond union identity']+=1
                m=true[a]*free[b];delta=H[a]-H[b]
                connected+=m*delta*event;disconnected+=m*delta*(1-event)
                abs_weight+=m*abs(delta)*event;true_abs+=true[a]*true[b]*abs(delta)*event
        assert disconnected==0 and connected==diff
        assert abs(diff)<=abs_weight<=q**4*true_abs
        counts['exact free-boundary exchange']+=1
D=10;nang=D+1; nodes,weights=roots_legendre(D//4+1);u=(nodes+1)/2;w=weights/2
angles=np.arange(nang)*2*np.pi/nang
X=np.array([(np.sqrt(t)*np.cos(a),np.sqrt(t)*np.sin(a),np.sqrt(1-t)*np.cos(b),np.sqrt(1-t)*np.sin(b)) for t,a,b in product(u,angles,angles)])
W=np.repeat(w/nang**2,nang**2)
assert abs(W.sum()-1)<1e-14 and np.min(W)>0
maxerr=0
for ex in product(range(D+1),repeat=4):
    if sum(ex)>D:continue
    if any(k%2 for k in ex):expected=0.
    else:
        h=[k//2 for k in ex];tot=sum(h)
        expected=float(prod(Q(factorial(2*j),4**j*factorial(j)) for j in h)/factorial(tot+1))
    got=float(W@np.prod(X**np.array(ex),axis=1))
    err=abs(got-expected);maxerr=max(maxerr,err);assert err<2e-13
    counts['numerical Hopf monomial tests']+=1
rng=np.random.default_rng(20261204)
for seed in range(8):
    S=rng.normal(size=(3,4));S*=2/np.linalg.norm(S,axis=1)[:,None]
    a=np.arange(4)*np.pi/2
    X0=np.array([(np.sqrt(.5)*np.cos(t),np.sqrt(.5)*np.sin(t),np.sqrt(.5)*np.cos(s),np.sqrt(.5)*np.sin(s)) for t,s in product(a,a)])
    beta=(1+seed%4)/2
    B=np.exp(beta*X0@X0.T);H=np.exp(beta*S@X0.T)/len(X0)
    mark=beta*(1-X0[:,0]);f=(H[0]@B)*H[1];right=B@H[2]
    val=(f*right)@mark/(f@right)
    mass=H[0,:,None,None]*H[1,None,:,None]*H[2,None,None,:]*B[:,:,None]*B[None,:,:]
    direct=np.sum(mass*mark[None,:,None])/mass.sum()
    assert abs(val-direct)<1e-12;counts['numerical message passing']+=1
for k,v in counts.items():print(k,v)
print('maximum monomial residual',maxerr)
print('total exact',sum(v for k,v in counts.items() if 'numerical' not in k))
print('total numerical',sum(v for k,v in counts.items() if 'numerical' in k))
```

Observed output with OPENBLAS_NUM_THREADS=1:

    density ratio 768
    bond union identity 40960
    exact free-boundary exchange 16
    numerical Hopf monomial tests 1001
    numerical message passing 8
    maximum monomial residual 1.1102230246251565e-16
    total exact 41744
    total numerical 1009

The message-passing fixtures independently enumerate the finite quadrature sums; they do not compare the three-link result against a certified continuum integral. No full Wilson simulation or independent mathematical review was obtained. The analytic quadrature degree proof is separate from its numerical checks.

## Disposition

The original conditional retained temporal score mean admits an explicit logarithmic-radius local exterior approximation with arbitrary prescribed mesh-power error, and positive quadrature of that approximation costs only polynomially many arithmetic operations in log(1/a) under the stated clock. This is a change from controlling only the conditional innovation or considering special prescribed axial exteriors. It reduces the original separated pairing with a fixed physically normalized remote source to an actual local exterior function, with the original reflected budget. It covers the orbit-common four-face mean as well as a specified face. The coherent retained function is not a constant, and no estimate of its correlations in the actual Wilson exterior law is supplied. The prior axial same-law and coherent exterior controls therefore remain applicable. The full native scalar coefficients, physically normalized long-distance decay, inverse stress moment, continuum construction and common positive mass threshold remain open. Next research should target the actual joint law of these localized exterior functions at separated physical supports; do not count further numerical integration accuracy or reduced support alone as physical decay. Preserve Calvin's authoritative register/receipt, frozen manuscript, approved app, operating guide, main and existing scheduler. Additive research evidence only, pending independent referee; no Phase 15, publication, external outreach or priority certification.
