# Separated block contrasts in the actual Wilson exterior Fisher matrix

December 4, 2026 UTC. Track A C/D1. Extends the [homogeneous exterior Fisher budget](2026-12-04-actual-wilson-exterior-fisher.md) to signed, non-homogeneous, independently varied block profiles. For disjoint groups it bounds the actual unconditioned crossed action covariance, after coupling averaging and volume normalization. This measures more than the homogeneous zero mode, but does not settle the native coupling.

## Affine two-parameter actual law

Fix the same disjoint vertex-box tiling of the isotropic periodic reference page, V=n⁴, n≥H², H comparable to β^η for fixed 0<η<1/120. Let S_i be the closed-box plaquette action of box i, with crossing plaquettes in S_cross. Fix arbitrary deterministic signed weights |w_i|,|v_i|≤1, which can depend on the geometry. The actual law studied here has density proportional to
```
exp[−β S_cross − Σ_i b_i S_i],   b_i=β(1+t w_i+s v_i).
```
Use a fixed small square |t|,|s|≤a<1/4; all b_i are between fixed positive multiples of β. Use the original exterior G for all boxes, with only links touching box interiors free. The action in distinct free sets is conditionally independent given G. The two bare derivative sources are X=βΣ w_i S_i and Y=βΣ v_i S_i, with signs allowed. Let P=V^(-1)log Z and let q_i and r_i be the one-color open and Dirichlet ranks as in the preceding batch.

The [uniform box pressure comparison](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md) works with separate b_i:
```
|P−P_ref|≤C ε_β,  P_ref=C_tiling−(3/(2V))Σ_i q_i log(1+t w_i+s v_i),
ε_β=(log β)/H+β^(-1/5).
```
For the upper bound, dropping the (positive-priced) crossing action leaves independent open boxes, each with its own coupling. For the lower bound, cap seam and boundary non-tree links at c/√β as before; every crossing action costs O(V/H), the conditional Gaussian shift prices each box O(H³), and the free rank/determinant differences cost O(H³ log β) per box. Relative log-cap errors are O(H⁴β^(-1/5)) in each box. The same reference determinants are fixed in t,s; all comparisons are uniform when couplings remain in fixed compact ratios to β. Classical box-bracketing background: [Chatterjee](https://arxiv.org/abs/1602.01222). Thus the comparison is against the explicit inhomogeneous normalized pressure, not a fit after taking derivatives.

## A per-volume bad-box bound in the tilted law

No inhomogeneous chessboard estimate is assumed. Multiply all couplings, including crossing ones, by λ in a fixed neighborhood of one. The same comparison holds with an extra reference term −(3/(2V))Σ_i q_i log λ. A fixed left secant in λ bounds the average full scaled action under the tilted law by C V, since all coefficients of plaquette deficits are at least cβ. Thus E_(t,s)[β S]≤C V.

In a bad box some boundary plaquette chord exceeds the threshold b_i^(-9/20), so that a boundary plaquette has bare scaled price β h_p≥c β^(1/10), using h_p equal to half the squared SU(2) chord. Such plaquettes lie on the closed-box boundary and cannot be charged to different disjoint vertex boxes. It follows that
```
E_(t,s)[number of bad boxes] ≤ C V β^(-1/10).
```
On each good boundary the true conditional box chart and paired-variance argument of the preceding Fisher batch apply at b_i. Their Gaussian conditional center is the actual boundary harmonic field, perpendicular to fluctuations for the full box action. The error in the conditional variance of b_i S_i is at most C H⁴ Δ with Δ=H⁴β^(-1/5), plus negligible Gaussian tails. Multiplying by (w_i/(1+t w_i+s v_i))² and summing (with only nonnegativity on bad boxes) yields
```
V^(-1) E Var(X | G)
  ≥ (3/(2V))Σ_i r_i w_i²/(1+t w_i+s v_i)² − C[Δ+H⁴β^(-1/10)+tails].
```
The same holds for Y. This uses a sum of individual bad probabilities, not a good event in the full volume. The bad-box error vanishes even without the previous exponentially small homogeneous boundary probabilities.

## Signed crossed response on the same two-parameter family

For affine parameters, the original law gives ∂_tt P=Var(X)/V. Hence the diagonal exterior information I_tt=Var(E[X|G]) obeys
```
0≤ I_tt/V ≤ ∂_tt(P−P_ref)+C δ_β,
δ_β=H^(-1)+Δ+H⁴β^(-1/10)+tails,
```
using q_i−r_i=O(H³) per box. The reference Hessian is uniformly bounded on the domain. Standard one-coordinate convex secants with step comparable to √ε_β give |∂_t(P−P_ref)|≤C√ε_β on a smaller fixed square, uniformly in the other coordinate. Indeed the error of differencing P−P_ref at step h is O(ε_β/h), while the bounded reference second derivative costs O(h). The same argument gives the s-derivative estimate. Integrate the displayed nonnegative bound on any t interval J_t contained in the smaller square to obtain
```
∫_(J_t) I_tt/V ≤ C(√ε_β + |J_t| δ_β),  uniformly in s.
```
For a rectangle J_t×J_s of positive side lengths L_t,L_s within the smaller square, use the entrywise positive-semidefinite inequality |I_ts|≤√(I_tt I_ss), where I_ts=Cov(E[X|G],E[Y|G]), followed by Cauchy–Schwarz over the **same** tilted laws:
```
average_(J_t×J_s) |I_ts|/V
 ≤ C [(√ε_β/L_t+δ_β)(√ε_β/L_s+δ_β)]^(1/2).
```
Fixed rectangles qualify, and shrinking rectangles qualify if both side lengths dominate √ε_β. If w and v are supported on disjoint box groups, Cov(X,Y|G)=0 exactly, so in that case I_ts=Cov(X,Y) for the full compact law. Thus the absolute mixed susceptibility of separated aggregate bare-action groups is controlled after tilt averaging. Support may be separated by any intervening ensemble of boxes; the estimate supplies no additional decay with separation. The denominator is the entire volume: small supports give no source-local consequence. Nothing in the result replaces all signs by a joint absolute action.

## Native-point control fails for this information mechanism alone

An exponential-family comparator illustrates both the value and limit of the signed test. Give two groups a shared binary exterior η∈{0,1}, with scaled sources X=Dη and Y=D(1−η) after subtracting deterministic parts, D=eV. Choose equal exterior base weights at the native point. The homogeneous score X+Y is constant, while Cov(X,Y)/V=−e²V/4 at (t,s)=(0,0). Under independent affine tilts the probability p of η=1 is (1+exp(D(t−s)))^(-1), and |Cov(X,Y)|/V=(D²/V)p(1−p). Integrating along t on any interval at fixed s gives at most D/V=e, by the derivative of the binary probability. Thus small signed averaged budgets, even along both parameters, do not rule out a sharp correlation ridge through the native point. This is a coherent control, not a compact Wilson counterexample.

The argument neither bounds the actual physical stress normalization nor pays the missing inverse moment. After the homogeneous and inhomogeneous tests, repeating pressure averaging against more profiles does not resolve the same native-point obstruction. Pivot toward original-law separated source estimates rather than infer a bound at the native clock from these averages. Internal referee checked the tilted comparison, bad-box overlap, signed mixed estimate and scope. [4,032 exact checks](verify-wilson-signed-block-fisher.mjs) exercise finite ranks, separated conditional covariance, and the binary spike.
