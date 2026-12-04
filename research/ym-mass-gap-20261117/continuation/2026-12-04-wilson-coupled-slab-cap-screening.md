# Adjacent Wilson planes screened in one coupled slab

December 4, 2026 UTC. Track A, C/D1. Base `140cba43946a55f2afece7d7956a623a494dc402`. This tests whether the [one-plane cap result](2026-12-04-wilson-dense-conditional-cap-screening.md) accepts what used to be retained transverse neighbors. It does: a growing number of such planes can be updated jointly without any whole-volume good event. The remaining shared normal faces and connector fields are not screened.

## Statement

Use the original homogeneous periodic four-dimensional SU(2) Wilson law on compatible nonaliasing pages with bounded log(2+beta)/N, as in the [unshifted marked-action theorem](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). Fix one link direction mu. Internal mu-links are based on a rectangular horizontal array in two other directions and on layers z=1,...,K−1 in the fourth direction, for K≥2. Keep the two actual normal faces z=0 and z=K in S, as well as all perpendicular connector links and other necessary exterior dependencies. The actual lateral boundary of parallel links is B. Let d(v) be horizontal distance to the lateral rim of the internal array.

For beta≥10 K² and bounded real G with no explicit B dependence, depending on S and a support P of internal links with deterministic coordinatewise chord Lipschitz constants L_v, write g(S,B)=E[G|S,B]. Then, with universal c>0 and C uniform on the marked-moment pages,
```
||g(S,B) - E[G|S]||_2
  <= C sum_(v in P) L_v [K exp(-d(v)/K) + K^(3/2) exp(-c beta / K^4)].
```
In particular one can take growing thickness K≈beta^alpha for any fixed 0<alpha<1/4. The bound uses neither rare-event independence nor an all-good slab. It does not pay the physically normalized trace under logarithmic running. The normal faces and S retain their exact joint marginal; a bound conditional on them is not a bound on their collective dependence.

## Actual targets and geometry

For any fixed S, the true conditional action on these links has the pair terms beta x_v·O_vw x_w from the incident plaquettes, where O is an orthogonal isometry known from S. Each nonrim interior link has six unit effective targets, from its four horizontal and two vertical neighbors, including the original normal faces if adjacent. There is now no fixed private staple at a generic interior site.

In each column transport the actual bottom link X_0 consecutively by the vertical O's to define centres A_z; they depend on S only. If delta_j is the actual Wilson chord across the vertical bond (j,j+1), then |X_z−A_z|≤sum_(j<z) delta_j, also for the actual top link X_K. The signed phase or orientation causes no issue because every transport is an isometry. Thus, with r=1/(20K):
- A site outside the pole cap |u|≤r forces some genuine vertical plaquette chord > r/K (irrelevant equality events can use ≥).
- A horizontal edge with |A_v−O_vw A_w|>r forces one of the genuine plaquettes on the two vertical paths or their connecting horizontal face to have chord >r/(2K).
- A top face whose transported target differs by >r from the adjacent centre likewise forces a chord >r/K. At the bottom the target is its adjacent centre exactly. All internal vertical centres align exactly.

Each of those events, or its finite-degree neighborhood union, has probability at most C K exp(−c_0 beta/K^4) in either original replica under the original one-mark theorem: the worst path has at most 2K plaquettes and the action threshold is at least r²/(8K²). No gauge fixing to a flat background is used.

## Good rows and finite-volume comparison

Apply the same two-replica disintegration as in the one-plane proof: draw actual lateral boundaries independently given S; record the two cap patterns; freeze the values in both replicas on the union of outside-cap sites; recouple the remaining exact cap-truncated conditional specifications. Exceptional rows are the lateral rim, the frozen sites and their nearest neighbors, and rows with a bad geometric target, including actual top targets. All other rows see six unit targets within 2.1r of their centre: each neighboring quaternion inside a cap is within 1.1r of its own centre. The normal faces are shared and supply **zero** boundary discrepancy; only the original top alignment failure is charged as an exception. The signed permutations and cap construction are gauge covariant.

For beta≥10K² the cap chart log-density Hessian is at least
```
beta * 6(1 − (2.1r)^2/2) − 1.01 >= 6 beta(1 − 1/(40K²)).
```
Brascamp–Lieb followed by covariance Cauchy–Schwarz, just as before, bounds each chord response coefficient by `1/[6(1-r²)(1−1/(40K²))] <= q=(1+1/(10K²))/6`. This is a response bound, not a claim that six times q is less than one. The finite-volume comparison is classical [Dobrushin transport](https://arxiv.org/abs/1308.4117) with a nonconstant weight that captures the fixed normal faces.

Let Q=q times nearest-neighbor adjacency with vertical values zero at z=0,K, and omit lateral edges leaving the array. The positive sine profile w(z)=sin(pi z/K) satisfies Qw≤rho_K w, where rho_K=q[4+2cos(pi/K)]≤1−1/(2K²). Indeed 1−cos(pi/K)≥2/K². Thus iteration for good rows is convergent in weighted supremum norm; all bad rows can be assigned worst chord discrepancy 2 and have no asserted contraction. The random-scan coupling with these bounds is justified by averaging its update recursion or iterating the positive upper envelope. Both marginals remain original after the pattern and values are integrated back.

## A geometric lateral barrier and a polynomial defect budget

For each of the four lateral faces let m_f(v) be horizontal distance to that face. Apply Q away from the rim to `w(z) exp(-m_f/K)`. The multiplier is at most
```
q[2+2cosh(1/K)+2cos(pi/K)] < 1,
```
using cosh(1/K)−1≤.55/K². Because w(z)≥2/K, the sum of the four functions multiplied by K is a positive supersolution W which pays 2 at every lateral rim site and has W_v≤4K exp(−d(v)/K).

With J the indicator of nonrim exceptional rows, define R=2(I−Q)^(-1)J. It pays 2 at all these rows, and W+R bounds the comparison by the positive weighted maximum principle. The deterministic comparison is also ≤2, so one may instead bound it by W+min(2,R). For the expected random defect allowance, the simple polynomial h=z(K−z) with zero values on the normal faces yields
```
(I−Q)h >= 2q − (6q−1) K²/4 > .30 .
```
The inequality includes skipped lateral edges, which only help. This proves (I−Q)^(-1)1≤C K²; the sine weighted-norm bound alone would lose an unnecessary factor K. Since E J≤C K exp(−c_0 beta/K⁴) under the unchanged marginals, E R≤C K³ exp(−c_0 beta/K⁴) uniformly in horizontal area. Also min(2,R)^2≤2R. Therefore the L² comparison is at most W plus C K^(3/2) exp(−c_0 beta/(2K⁴)). Integrating at fixed S,B_1,B_2 and applying Jensen as in the one-plane argument proves the stated bound on g. If all dependencies fit in a single reflection half, the reflected norm prices just the paired difference from E[G|S], without bounding that retained mean.

## Why the horizontal decay rate cannot be taken thickness-independent by this argument

In the flat Gaussian benchmark with the same nearest-neighbor harmonic equations, freeze z=0,K and take lateral data proportional to w(z), independent of the other horizontal direction. On the semi-infinite horizontal array x≥0 the harmonic continuation is exactly exp(−theta_K x)w(z), since `2cosh(theta_K)+2+2cos(pi/K)=6`. Thus theta_K=arcosh(2−cos(pi/K))=pi/K+O(K^−3), with no positive thickness-independent exponent. This is an exact linear Dirichlet comparator, not a lower bound on the interacting Wilson conditional response or on any physical spectral weight. Growth at logarithmic beta still gives a physically shrinking thickness. Bridging to fixed physical transverse distances requires new information about the common normal faces and connectors, not treating their unknown covariances as contraction rates.

Separate internal referee checked the geometry, cap transport, weighted sine barrier, and Gaussian mode. [Fixture](verify-wilson-slab-cap-screening.mjs): 1,497 exact rational inequality checks and 4,360 Gaussian-mode numerical residual checks. No claim of gap, originality, or continuum control.
