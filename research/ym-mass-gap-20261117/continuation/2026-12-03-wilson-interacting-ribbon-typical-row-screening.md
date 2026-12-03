# Typical-row conditional endpoint screening on a three-rail interacting Wilson ribbon

December 3, 2026 UTC. Track A / C,D1. Initial base `299c5d05ec387bdf6463ef41e95b1d1d6fb7900e`; reconciled with concurrent head `1a2635c25b35a23f736df17589ca336a0fa30285`. This extends the [one-rail physical endpoint estimate](2026-12-03-wilson-connected-strip-physical-endpoint-screening.md) by using the actual marked-action moment to pay atypical side fields. It preserves the complete homogeneous finite-regulator Wilson action, including interaction between rails. The concurrent [matched-word Haar/relative Gram result](2026-12-03-wilson-matched-word-haar-and-retained-gram.md) cancels the constant same-word terms for a centered remote source, but retains coherent exterior Gram responses; this note does not claim to resolve those responses. Classical minorization, Markov contraction and elementary quadratic bounds are used; no priority claim or independent referee for this note.

## 1. Exact original interacting ribbon geometry

Take a nonaliasing periodic four-dimensional SU(2) lattice with probability Haar, isotropic beta>=1, and the [marked action moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) on its declared compatible pages with bounded log(2+beta)/N. Here N denotes the period in that theorem, not the number of rows in the ribbon. Choose distinct directions mu,nu,eta and the fourth direction xi. Select the mu-oriented links U_(i,j) based at x+i e_nu+j e_eta with 1<=i<=L, 1<=j<=w. Retain rows 0 and L+1 of the same w links as endpoints. Choose nonwrapping coordinates, no wrap adjacency between the endpoint rows, and enough transverse clearance that the two external side lines are distinct. The width w is fixed in the calculation; the useful physical regime below is w<=3. All other original links remain in the complement.

Exactly one actual plaquette joins each longitudinal pair (i,j),(i+1,j) and each lateral pair (i,j),(i,j+1). The two connectors in such a face are retained. There are p_j=1_(j>1)+1_(j<w) lateral neighbors in a row, hence s_j=4-p_j side plaquettes incident to each selected link, with just that one selected link. Orient all quaternion targets consistently. For a fixed complete exterior, the conditional ribbon law has exactly the factors

    prod_(i,j) exp(beta U_(i,j) dot S_(i,j))
    prod_(i,j<w) exp(beta U_(i,j) dot O_(i,j) U_(i,j+1))
    prod_(i=0,...,L;j) exp(beta U_(i,j) dot P_(i,j) U_(i+1,j)),

where S_(i,j)=sum_l z_(i,j,l) over its s_j unit side targets, and O,P are quaternion isometries determined by the frozen connectors. Endpoint rows are fixed in this conditional density. The convention for plaquette orientation can be absorbed into these linear orthogonal maps. All factors from faces containing active links are included. No independent-rail assumption or altered marginal law is made.

Let S be a sigma-algebra of actual retained side links and connectors, containing those on which these factors depend, and optionally the external dependencies of a test, but not containing any selected links or endpoint-row links. The conditional law given S and the endpoints is the same displayed law by the tower property. A test of rows l,...,r may depend on S but may not explicitly depend on the two endpoint rows. For the reflected-source application below the entire ribbon, S, and endpoints must be in one open geometric reflection half, with the entire source stencil in the other. We do not condition on the source and subsequently assert a Wilson heat bath.

## 2. A genuine exterior good-row event

For row i choose a fixed declared side staple direction (e.g. the +xi staple) and let A_j be its unit target at rail j. In this section suppress i. Define the nonnegative exterior roughness

    E_i = sum_(j,l) (1-A_j dot z_(j,l))
            + sum_(j<w) (1-A_j dot O_(i,j) A_(j+1)).

It is measurable in S, gauge invariant, and uses no active link. For any completion of the actual row, each first term is at most twice the sum of the two genuine side face prices: use ||A-z||² <= 2(||A-U||²+||U-z||²). Each lateral term is at most three times the sum of the two reference side face prices and the genuine lateral face price, by the three-term chord triangle. A reference side face is charged at most 2s_j+2+3p_j<=12; other faces are charged at most this amount as well. Therefore

    E_i <= 12 sum_(p in P_i) h_p,

where P_i consists of the original side and lateral plaquettes on that row, with exactly 3w+1 distinct faces. The sets P_i for distinct rows are disjoint because those faces lie at the corresponding fixed nu coordinate; the longitudinal faces are not marked. This is a deterministic inequality on the original Wilson fields, not a claim of independence of those faces.

Declare row i good if beta E_i<=K for a fixed K. For any deterministic consecutive buffer of n rows, if at least n/2 rows are bad, the sum of their E_i exceeds nK/(2 beta). The marked-action moment on all (3w+1)n genuine distinct faces gives, for a fixed sufficiently small delta>0,

    Pr_full(at least n/2 bad rows)
      <= exp[-delta nK/24 + C delta (3w+1)n(1+log(2+beta)/N)]
      <= exp(-c_1 n),

by choosing K sufficiently large once for the uniform compatible-page bound (e.g. choose the first exponent <=-n). The last constant is independent of the length, other volumes and beta on these pages. No assertion that the good events are independent, or that every row is good, enters this bound.

## 3. Better row minorization from the actual pinning geometry

Fix S and the right endpoint row. The genuine conditional row transitions from left to right have positive densities relative to product Haar on (S^3)^w. Their unnormalized form for previous row x and next row y is

    H_x(y) = exp[ beta sum_j (x_j dot P_j y_j + S_j dot y_j)
                    + beta sum_(j<w) y_j dot O_j y_(j+1) ] M(y),

where M(y) is the true future partition message with the right endpoint held fixed. It is either the last endpoint factor, or an integral of exp(beta sum_j y_j dot P'_j t_j) against a positive measure in the next row and all later rows. In both cases

    |log M(y)-log M(A)| <= beta sum_j ||y_j-A_j||.

This follows pointwise inside the integral from the unit norm of each t_j and the isometries. The incoming contribution has the same Lipschitz cost, uniformly in x. This step uses the actual future message; it does not bound it by a constant independent of y.

Let d_j=||y_j-A_j||, delta_j=sum_l ||z_(j,l)-A_j||, and E_lat be the second sum in E_i. The side contribution obeys

    S_j dot(y_j-A_j) <= -s_j d_j²/2 + delta_j d_j.

The lateral contribution to the log ratio relative to A is at most beta E_lat, since each scalar product is at most one. Combining and completing squares yields for every y and every incoming x,

    log[H_x(y)/H_x(A)]
      <= beta sum_j [(2+delta_j)d_j-s_j d_j²/2] + beta E_lat
      <= beta sum_j (2+delta_j)²/(2 s_j) + beta E_lat.

On a good row, delta_j²<=2s_j sum_l(1-A_j dot z_(j,l)) by Cauchy-Schwarz. Thus the last bound is at most

    A_w beta + B_w sqrt(K beta) + K,
    A_w = sum_j 2/s_j,
    B_w = 2 sum_j sqrt(2/s_j).

Indeed the linear-in-delta_j term is bounded by B_w sqrt(K beta), and the quadratic-in-delta_j term plus beta E_lat is at most beta E_i<=K. The normalizing integral over probability Haar is therefore at most H_x(A) times the exponential of this bound. There is no hidden partition factor from the rest of the ribbon.

For a lower bound on a common cap, use the full absolute Lipschitz estimate for log H_x: each y_j incurs at most beta(s_j+2+p_j)=6 beta times d_j, including the actual future. On the common product cap d_j<=1/beta all j, H_x(y)>=H_x(A) exp(-6w). The probability-Haar chord cap of radius 1/beta on S^3 has mass at least c_0 beta^(-3), where c_0=sqrt(2)/(3 pi): integrate the radial density (2/pi)sqrt(t(2-t)) from 0 to 1/(2 beta²) and use sqrt(2-t)>=1. Consequently every incoming row x has the same probability minorant

    P_i(x,dy) >= q_beta nu_A(dy),
    q_beta = (c_0 beta^(-3))^w
                 exp[-A_w beta-B_w sqrt(K beta)-K-6w],

where nu_A is probability Haar restricted and normalized on the product cap. The minorant is uniform in incoming x and the fixed right endpoint, but conditioned on the actual good side row. The constant can be kept smaller than the true common mass; it is not a claim of optimality. Subtracting this common subprobability proves a TV contraction coefficient <=1-q_beta on every good row. Bad rows can be bounded by one. The reversed chain has the same result since the messages and incoming factors obey the same bounds in reverse.

For w=1, A_w=1/2. For w>=2, A_w=4/3+(w-2), so A_2=4/3 and A_3=7/3. This is different from the all-exterior row estimate tanh(w beta), whose contraction deficit may only be of order exp(-2w beta). The improvement is conditional on a good row; the exceptional-row count is controlled separately in section 2.

## 4. Actual-law reflected-source error at fixed physical scale

For a real bounded gauge-invariant probe G of rows l,...,r and S, |G|<=M, let

    g(S,u,v)=E[G | S,endpoints u,v],
    g_*(S)=E_full[G | S].

Changing just the left endpoint while keeping the right fixed gives an oscillation bound 2M(1-q_beta)^(# good rows in [1,l]); use row contraction through l and the fact that continuing to the rest of the segment with the same transition kernels cannot increase TV. The analogous right-end bound uses [r,L]. Change one end at a time and average the bound over the ACTUAL endpoints conditional on S. Thus, on the event that each buffer has at least half good rows, putting n=min(l,L+1-r),

    |g-g_*| <= 4M exp(-n q_beta/2).

The complementary event has original probability <=2 exp(-c_1 n). Everywhere |g-g_*|<=2M since both conditional means are in [-M,M]. We obtain the original probability norm bound

    ||g-g_*||_2 <= 4M exp(-n q_beta/2) + 2 sqrt(2) M exp(-c_1 n/2).

All functions are gauge invariant in the stated geometry; the conditional distributions and cap references transform covariantly. If centered real F is wholly in the other open reflection half with its original normalization and reflected budget C_F=E[F theta F], then the exact conditional identity E[FG]=E[F g] holds because F is outside the active ribbon. Reflection-positive Cauchy-Schwarz followed by ordinary probability Cauchy-Schwarz for the opposite-half error gives

    |E_full[F G]-E_full[F g_*]|
      <= sqrt(C_F) [4M exp(-n q_beta/2)+2 sqrt(2) M exp(-c_1 n/2)].

The entire tested dependencies, including side staples, connectors and endpoint rows, must have the stated reflection clearance. This is an absolute original-law signed-pairing error, not a ratio involving a changed partition function, and needs no coincident variance of F. The moment estimate for exceptional rows is under the original law, not a claimed uniform conditional probability under arbitrary exterior fields or signed tilts.

There is a companion conditional innovation estimate within the ribbon. For two bounded probes supported on disjoint row intervals, condition first on S and both endpoints. By the same Markov contraction the covariance has absolute value at most twice the product of their suprema times (1-q_beta) to the number of good intervening rows (count the transitions from the last row of the first interval to the first row of the second). Apply the exceptional-row estimate to that deterministic buffer. The remaining endpoint-mean covariance in the law-of-total-covariance formula given S is bounded by the preceding endpoint oscillation estimate for one probe times the other probe's supremum, averaged over S. If that probe also has both endpoint clearances, this proves small E_full |Cov(G_1,G_2|S)| on the same scale. The retained Cov(E[G_1|S],E[G_2|S]) is not estimated. This is a conditional result for the stated bounded probes, not a source expansion theorem.

## 5. Physical clock and strict scope

The [one-rail report](2026-12-03-wilson-connected-strip-physical-endpoint-screening.md) checked the pinned defining-representation SU(2) normalization: [HierarchyBridge.regular](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/HierarchyBridge.lean), [RawAxis](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Pert/Asymptotics/RawAxis.lean) and [Colors](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/Colors.lean) select 2b0=11/(3pi²) under their assumptions. Denote this slope by c_* = 0.371511006689... . No independent validation of external continuum existence is implied.

For fixed K,w, log(q_beta) >= -A_w beta-o(beta). On the stated logarithmic clock beta/log(1/a)->c_*, with n>=delta_phys/a for a decreased fixed positive physical clearance, we have

    n q_beta >= const * a^[-1+c_* A_w+o(1)].

In particular the strict margins 1-c_* A_w are positive for w<=3. Equivalently choose c>c_* and epsilon>0 with c(A_w+epsilon)<1 and eventually q_beta>=exp[-(A_w+epsilon)beta]>=a^[c(A_w+epsilon)]. Thus the conditional endpoint error is smaller than every positive power of a, also after polynomial probe/source-budget factors or a polynomial number of separately qualified comparisons. Width three is the largest width on this clock paid by THIS displayed A_w bound. Width four's bound fails to give decay; this is not a proof that four-rail transmission persists. No optimal exponent or phase transition is claimed.

The improvement is restricted to fixed transverse width (physical width w a tends to zero). The extensive retained side fields can still carry the full coherent neutral response. The previous prescribed-exterior counterexample remains relevant. A full fixed-physical-width block contains O(a^-1) or more rails and the coefficient above does not pay that geometry. Marginalizing several ribbons generally changes the effective interactions, so the original conditional structure cannot be assumed on the next layer. No complete stress expansion in these bounded probes, full source-to-side-field bound, critical inverse moment, continuum construction or physical mass gap follows.

## 6. Executed checks

The following Python 3 fixture was run locally, using exact integer geometry, Fraction rational finite-state comparisons and NumPy/SciPy floating-point comparisons. The finite-state model uses four unit quaternion states and is a conditional comparator, not numerical integration over SU(2). The nonaligned tests use actual unit quaternion vectors and a positive mixture of future factors to check the deterministic inequalities. The analytic proofs above, not the finite tests, justify the continuous original-law result. No independent mathematical referee for this new calculation yet.

```python
from fractions import Fraction as Q
from itertools import product
from collections import Counter
import numpy as np
from math import exp, log, pi, sqrt

counts=Counter()
# Verify complete original plaquette incidence, including endpoint rows and all side marks.
for n,w,L,mu,nu,eta in product((6,7),(1,2,3),(1,2),range(4),range(4),range(4)):
    if len({mu,nu,eta})!=3:continue
    if max(L+2,w+2)>=n:continue
    def shift(x,d):return tuple((t+(i==d))%n for i,t in enumerate(x))
    def key(i,j):return (tuple(i if k==nu else j if k==eta else 0 for k in range(4)),mu)
    act={key(i,j):(i,j) for i in range(1,L+1) for j in range(1,w+1)}
    ends={key(i,j):(i,j) for i in (0,L+1) for j in range(1,w+1)}
    side=Counter();lat=Counter();long=Counter();edge=Counter()
    marks={i:set() for i in range(1,L+1)}
    for x in product(range(n),repeat=4):
        for a in range(4):
            for b in range(a+1,4):
                face=[(x,a),(shift(x,a),b),(shift(x,b),a),(x,b)]
                hit=[act[k] for k in face if k in act]
                end=[ends[k] for k in face if k in ends]
                if not hit:continue
                assert len(hit)<=2
                if len(hit)==2:
                    (i,j),(k,l)=sorted(hit)
                    assert not end
                    if i==k:
                        assert l==j+1;lat[i,j]+=1;marks[i].add((x,a,b))
                    else:
                        assert k==i+1 and l==j;long[i,j]+=1
                elif end:
                    (i,j),=hit;(k,l),=end
                    assert j==l and abs(i-k)==1;edge[i,j,k]+=1
                else:
                    (i,j),=hit;side[i,j]+=1;marks[i].add((x,a,b))
    for i in range(1,L+1):
        for j in range(1,w+1):
            assert side[i,j]==4-int(j>1)-int(j<w)
        assert len(marks[i])==3*w+1
        assert all(lat[i,j]==1 for j in range(1,w))
        if i<L:assert all(long[i,j]==1 for j in range(1,w+1))
    assert all(edge[1,j,0]==edge[L,j,L+1]==1 for j in range(1,w+1))
    assert len(set().union(*marks.values()))==sum(map(len,marks.values()))
    counts['exact Wilson ribbon geometries']+=1

# Rational finite-state row comparator. Positive future messages come from a genuine additional row.
U=[(1,0,0,0),(-1,0,0,0),(0,1,0,0),(0,0,1,0)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
for w,base in product((1,2,3),(2,3)):
    X=list(product(U,repeat=w)); n=len(X); A=(U[0],)*w;ai=X.index(A)
    s=[4-int(j>0)-int(j+1<w) for j in range(w)]
    aw6=sum(12//v for v in s)
    q=Q(base)
    pair=[[q**sum(dot(a,b) for a,b in zip(x,y)) for y in X] for x in X]
    def row(y):return q**(sum(v*dot(U[0],z) for v,z in zip(s,y))+sum(dot(y[j],y[j+1]) for j in range(w-1)))
    row_w=list(map(row,X))
    for endpoint in (0,n//2,n-1):
        future=[sum(pair[y][t]*row_w[t]*pair[t][endpoint] for t in range(n)) for y in range(n)]
        for i in range(n):
            dsum=sum(a!=b for a,b in zip(X[i],A))
            for j in range(n):
                H=pair[i][j]*row_w[j]*future[j]
                H0=pair[i][ai]*row_w[ai]*future[ai]
                assert (H/H0)**6<=q**aw6
                counts['exact aligned-row ratio inequalities']+=1
            un=[pair[i][j]*row_w[j]*future[j] for j in range(n)]
            p=un[ai]/sum(un)
            assert (n*p)**6>=q**(-aw6)
            counts['exact aligned-row minorization']+=1

# Arbitrary unit-quaternion states and misaligned side fields: numerical deterministic row ratio checks.
rng=np.random.default_rng(20261203)
max_excess=-np.inf
for w,beta,seed in product((1,2,3),(1.,4.,16.,64.),range(16)):
    s=np.array([4-int(j>0)-int(j+1<w) for j in range(w)])
    def unit(x):return x/np.linalg.norm(x,axis=-1,keepdims=True)
    A=unit(rng.normal(size=(w,4)))
    if seed%2==0:A[:]=A[0]
    Z=[unit(A[j]+(.15 if seed%2==0 else .7)*rng.normal(size=(v,4))/sqrt(beta)) for j,v in enumerate(s)]
    Eside=sum(np.sum(1-z@A[j]) for j,z in enumerate(Z))
    Elat=sum(1-A[j]@A[j+1] for j in range(w-1)); K=beta*(Eside+Elat)
    assert K>=-1e-10;K=max(K,0)
    delta=np.array([np.linalg.norm(z-A[j],axis=-1).sum() for j,z in enumerate(Z)])
    logbound=beta*sum((2+delta)**2/(2*s))+beta*Elat
    bound2=beta*sum(2/s)+2*sum(np.sqrt(2*K*beta/s))+K
    assert logbound<=bound2+1e-9
    T=unit(rng.normal(size=(18,w,4))); p=rng.lognormal(size=18);p/=p.sum()
    from scipy.special import logsumexp
    def logfuture(y):return logsumexp(np.log(p)+beta*np.einsum('ndk,dk->n',T,y))
    x=unit(rng.normal(size=(w,4)))
    def logH(y):return beta*(sum(np.sum(z@y[j]) for j,z in enumerate(Z))+sum(y[j]@y[j+1] for j in range(w-1))+np.sum(x*y))+logfuture(y)
    H0=logH(A)
    for _ in range(64):
        y=unit(rng.normal(size=(w,4)))
        excess=logH(y)-H0-logbound;max_excess=max(max_excess,excess)
        assert excess<1e-9
        Y=unit(A+rng.normal(size=(w,4))*.05/beta)
        if np.max(np.linalg.norm(Y-A,axis=-1))<=1/beta:
            assert logH(Y)-H0>=-6*w-1e-9
        counts['numerical nonaligned-row comparisons']+=1
for k,v in counts.items():print(k,v,flush=True)
print('maximum observed upper-bound excess',max_excess,flush=True)
c=11/(3*pi*pi)
for w in (1,2,3,4):
    A=sum(2/(4-int(j>0)-int(j+1<w)) for j in range(w))
    print('width',w,'A_w',A,'1-c*A_w',1-c*A,flush=True)
```

Observed output (OPENBLAS_NUM_THREADS=1):

    exact Wilson ribbon geometries 288
    exact aligned-row ratio inequalities 26208
    exact aligned-row minorization 504
    numerical nonaligned-row comparisons 12288
    maximum observed upper-bound excess -0.9576204432396513
    width 1 A_w 0.5 1-c*A_w 0.8142444966557141
    width 2 A_w 1.3333333333333333 1-c*A_w 0.5046519910819043
    width 3 A_w 2.333333333333333 1-c*A_w 0.13314098439333244
    width 4 A_w 3.333333333333333 1-c*A_w -0.2383700222952394

Total 27,000 exact cases and 12,288 numerical deterministic cases. Case counts are not independent statistical samples, interval enclosures, or a full-lattice simulation. No failed assertion in the executed fixture.

## Disposition

A physical-scale conditional endpoint-screening bound now covers three interacting parallel rails, with the improved row minorant paid on an original-law good-row fraction and the exceptional probability paid by the actual marked-action moment. The original reflected-source budget controls the error without a coincident variance assumption. The main unresolved term is still the retained coherent side-field mean/relative Gram, not the endpoint error; a microscopic-width ribbon cannot close the physical infrared obligation by itself. The next meaningful test should identify a nonconstant retained relative-loop or side-field component of an actual normalized trace stencil and bound its correlation, or devise a genuinely growing physical cross-section comparison rather than merely optimizing fixed-width constants. Independent mathematical review remains pending. Preserve Calvin's concurrent authoritative receipt/register, the frozen manuscript, approved application, operating guide, main and scheduler. Additive branch evidence only; no Phase 15, publication, outreach, or scientific priority certification.
