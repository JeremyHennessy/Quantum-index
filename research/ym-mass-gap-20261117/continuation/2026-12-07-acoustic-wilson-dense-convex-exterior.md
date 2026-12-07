# A full intervening Wilson block under a correlated convex action change

December 7 UTC · Track A C/D1. In the ordered compact adjacent-path vacuum chart, the $h^{-4}$ bound on the separated covariance of bounded even singleton marks survives an arbitrary continuous even convex action change on **all** the middle faces, with no restriction on the number or strength of coupled modes or the smallness of the normalization. This advances the rank-three result to $O(h)$ modes of the actual intervening block in the ordered benchmark. It does not include modes close to the sources, arbitrary nonconvex tilts, a simultaneous compact limit or the full physical stress.

## Exact scope

Use the [growing-block acoustic chart](2026-12-07-acoustic-wilson-growing-block-canonical-bound.md). At width $h$ first take the weak-coupling limit from the exact rooted compact Wilson vacuum. Take two individual marked faces $A,B$ of three colors each, normalized to unit marginal covariance, and the entire intervening interval $C$ of width proportional to $h$, separated by a fixed positive fraction of $h$ from both marks and the boundaries. Let $Z$ be the whitened $3|C|$-dimensional middle field. A weight $\exp[-V(Z)]$ with $V$ continuous finite even convex, common color-rotation invariant, is realized as a bounded compact chart weight at each $h$ (subtract $V(0)$, so it is at most one). At each $h$ the Gaussian expectation is strictly positive. Ordered joint and normalized moment convergence for bounded chart-continuous marks follows at that fixed $h$; no relative compact error uniform in the possibly very small normalizer is asserted. The Gaussian statement itself holds for arbitrary bounded even marks.

## Dimension-free residual and exterior control

Write $P=\operatorname{Cov}(A,Z)$, $Q=\operatorname{Cov}(B,Z)$ and $\operatorname{Cov}(A,B)=rI_3$. Whitened cross estimates applied to lengths $1$ and $|C|$ give $\|P\|,\|Q\|\le C/h$, whereas $|r|\asymp h^{-2}$. Given $Z$, the means are $PZ,QZ$, and the residual diagonal covariances are $I-PP^*$ and $I-QQ^*$. Both are bounded below by $I/2$ at large $h$; the residual normalized cross has norm $O(h^{-2})$ by the exact subtraction $rI-PQ^*$. The parity/Hessian/Hermite proof in the [rank-three middle result](2026-12-07-acoustic-wilson-middle-collective-tilt.md) applies to this matrix regression: its conditional terms are bounded by
\[
 C\|f\|_\infty\|g\|_\infty\left(h^{-4}+h^{-2}|PZ||QZ|\right),
\]
and the covariance of conditional means is bounded by
\[
 C\|f\|_\infty\|g\|_\infty
 (E_\nu|PZ|^4\,E_\nu|QZ|^4)^{1/2}.
\]
In particular it is **not** necessary to bound $E_\nu|Z|^4$ independently of its growing dimension.

To pay the required projected moments, let $G$ be standard Gaussian and $\nu(dz)\propto e^{-V(z)}\gamma(dz)$. The function $H(x)=E e^{-V(G+x)}$ is even and log-concave, by Gaussian convolution and [Prékopa's marginal theorem, original paper, Theorem 6](https://acta.bibl.u-szeged.hu/14411/1/math_034_335-343.pdf#page=8). Therefore $H(x)\le H(0)$. Completing the square gives $E_\nu e^{t\cdot Z}=e^{|t|^2/2}H(t)/H(0)\le e^{|t|^2/2}$, uniformly in dimension and normalization. Integrating the resulting two-sided Chernoff tails gives $E_\nu|\ell Z|^4\le C|\ell|^4$ for any row vector. Applied to the three rows separately this gives $E_\nu|PZ|^4\le C\|P\|^4$ and the same for $Q$. Both connected terms are thus $O(h^{-4})$ for the true normalized tilted pairing. The known marginal-log-concavity inequality is not an originality claim.

## Sharpness even with all modes changed

Set $V(z)=\epsilon |z|^2/2$ with small fixed positive $\epsilon$. The whitened middle covariance becomes $\tau I$, $\tau=(1+\epsilon)^{-1}$, and the endpoint cross becomes $rI+(\tau-1)PQ^*$. Rotation symmetry makes $PQ^*$ scalar on the three colors. Its scalar absolute value is bounded by $C h^{-2}$ while $|r|\ge c h^{-2}$; choose $\epsilon$ small in terms of these constants to preserve at least half the original cross at every sufficiently large $h$. For the bounded gauge-invariant marks $e^{-|A|^2},e^{-|B|^2}$ the explicit Gaussian determinant difference is comparable to the square of that cross, hence $\Theta(h^{-4})$. This is a positive penalty on every middle mode, with normalizer $(1+\epsilon)^{-3|C|/2}$ exponentially small in width. The bound doesn't divide an unweighted covariance error by that tiny number. Conversely the earlier coherent variance-amplifying example is **not** in the class (its potential is concave in the amplified mode). The rate occurs in the corresponding Gaussian acoustic comparator, so it does not detect mass generation.

## Verification and next decision

154 checks compare direct sine sums, independent elimination and triangular whitening, bounded-mark determinant values and numerical quadrature of a coupled quartic intervention. These are numerical consistency controls, not proof of the inequalities. The argument pays covariance of the retained means for an entire separated middle block under a structural property of the weight, rather than a single selected direction. It still cannot be used on the actual nonlinear Wilson exterior without a justified comparison: global configuration-space convexity already has an adverse control, the physical source is not a bounded even singleton, and both support and compact errors must be controlled at fixed physical distance. Next: seek a local/source-specific negative-curvature compensation or change mechanism toward actual physical transfer; do not repeat ordered Gaussian rank expansions.

[Verification script](verify-acoustic-wilson-dense-convex-exterior.mjs).
