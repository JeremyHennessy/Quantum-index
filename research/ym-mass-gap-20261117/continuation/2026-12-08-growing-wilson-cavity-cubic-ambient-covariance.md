# The full thermal cubic covariance in growing compact Wilson cavities

December 8 UTC · C/D1. The [fixed-cavity cubic identity](2026-12-08-compact-wilson-cubic-harmonic-projection.md) left an actual exterior determinant. Combine the original-law chart with Wilson equipartition to control this term in a growing **lattice** window. The power of the spatial separation in the fluctuation part and the contribution of the retained means are proved separately.

## Scope and result

Use the compatible isotropic bare periodic SU(2) pages of the [marked-energy bound](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md). Fix 0<η<1/120, H=floor(β^η), ambient side n≥H², and central sites x,y so their shifted three-face stencils stay in the central fixed fraction of a closed cavity. Write R for the exact compact commutator density F·R_U F, U_x=β^(3/2)R(x), and
```
Δ=H⁴β^(-1/5),  ρ=(log β)/H+β^(-1/5),
τ=C(H^(-1)+sqrt(ρ)+Δ+negligible chart tails),
ε=C(Δ+β^(-3/10)+β^(-1/2)+negligible chart tails),
K=(1+d(x,y))^(-4)+H^(-4),   L=log(e/τ).
```
Use β large enough that 0<τ≤1/2. Constants only depend on fixed scopes and the central fraction. With the original exterior ℋ of the cavity,
```
|E Cov(U_x,U_y | ℋ)| <= C(K³+τ K²+τ L K+ε),
|Cov(E[U_x|ℋ],E[U_y|ℋ])| <= C(τ L²+ε).
```
Their sum bounds the complete actual covariance. For two distinct such cavities with no face meeting both free-link sets, conditional covariance given their joint exterior is exactly zero and only the second estimate is needed. In the common cavity the K³ term comes from three cross contractions; the channels with fewer cross contractions cost actual exterior moments, not a zero-forcing assumption.

## Uniform comparison for the unbounded signed marks

On the original chart good-boundary event let W be the scaled three-color linear curvature in the Dirichlet Gaussian with the actual forcing. Let h=E_G W and J(W) be the ordered polynomial from the transported identity, evaluated at its three distinct specified sites (with transports replaced by their chart linearization), as in the previous proof. The pointwise compact error after this local replacement is bounded on chart by Cβ^(-3/10) times 1 plus a local sum of |W|². This follows by telescoping the cubic and using the per-factor scaled error C√β r² on the chart of radius r=β^(-2/5). The separate exact quartic group-adjoint error has actual L^p norm O_p(β^(-1/2)) after scaling, also when conditioned by Jensen.

For each relevant site/orientation the Gaussian expectation of exp(λ|W|²) restricted to the chart, averaged over actual good exterior, is uniformly bounded for some fixed λ>0. Indeed, its conditional law on chart has relative density 1+O(Δ) versus actual on chart, and |W|²≤2β|F|²+Cβ^(-3/5) there, with |F|²≤2(1−Re P). The required exponential bound is the actual positive bare mark, not an imaginary trace bound. Related generating functions appear in [Faria da Veiga and O'Carroll](https://arxiv.org/html/2205.07376#S5), but the stipulated native real-price result supplies the present input.

The conditional Gaussian variance of each such W is at most I₃. Uniformly in the good exterior, the event |W−h|≤√12 has probability at least 3/4 by Markov; the chart has probability at least 3/4 for large β by the separately proved Gaussian tail. On their intersection |W|²≥|h|²/2−12. The preceding restricted expectation therefore bounds E[1_good exp(c|h|²)] for a fixed c>0. Define h=0 on bad exteriors. Gaussian exponential moments of the fluctuations now give uniform L^p moments of the full W after averaging good exteriors, at every fixed p. This avoids asserting small means uniformly over deterministic exteriors.

It follows that the conditional polynomial means agree in ambient L² to O(ε) and the one- and two-site unconditioned means agree to O(ε), interpreting the comparison polynomial as zero on bad exteriors. For clarity, on chart use the Cβ^(-3/10)(1+Σ|W|²) substitution error and 1+O(Δ) density comparison. Product errors of two cubic marks follow by Hölder, uniformly in the shifted faces. Off chart, the conditional actual probability on good exteriors is superpolynomially small and the raw compact scaled marks are bounded by Cβ^(3/2). The Gaussian tail is paid by conditional Cauchy–Schwarz using integrated higher moments just established (also for L² of conditional means). On bad exteriors use original higher L^p moments and the original exponentially small bad probability. Hence the errors do not assume bounded cubic observables, uniform small forcing, or independence of the actual exteriors. The same L²-mean and expectation bounds imply an O(ε) error when comparing the expectation of the conditional covariance with its Gaussian counterpart.

## Cross contractions and rare retained fields

The [actual equipartition](2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md), together with the interior harmonic mean-value estimate, supplies E|h|²≤τ for each central face. For a fixed bounded number of faces let M be the maximum of the corresponding |h|. Its second moment is O(τ) and it has the uniform exponential moment above. Splitting M² at a sufficiently large constant times log(e/τ) gives
```
E M^2 <= Cτ,  E M^4 <= Cτ L,  E M^6 <= Cτ L².
```
For example on the low event M^{2j}≤(CL)^{j−1}M²; the tail is O(τ) using the exponential moment and absorbing all polynomial factors into half its exponent. Thus ||J(h)||₂²≤CτL². The separated retained-mean covariance estimate is Cauchy–Schwarz, with the L² projection error and uniformly bounded original moments. No new covariance for the exteriors is assumed.

The Gaussian fluctuations have independent colors and identical face-to-face covariance P_I. The determinant at each mark contains one entry of each color in every monomial. Multiply two determinants, and for each pair of monomials integrate color by color: each color contributes a product of its two means plus a *cross* covariance. There are no internal contractions, even when the three faces of a mark are correlated. Subtracting the conditional means cancels exactly the degree-zero-cross term; terms with m=1,2,3 cross contractions have respectively 4,2,0 residual mean factors. The [central Dirichlet curl bound](2026-12-02-actual-ambient-wilson-curvature-high-pass-covariance.md) pays O(K) for each cross entry of the shifted stencils. Averaging and applying the M bounds gives τ L K, τ K², and K³. Summing over the finite signed list in the actual ordered operator preserves these upper bounds. For different cavities with no shared action face, actual conditional independence follows directly by splitting the action; no Markov assumption on the retained exterior is used.

In the restricted zero-mean Gaussian benchmark, take cross covariance K times the identity on the three face labels and mean h I in the corresponding 3×3 determinant matrices. Direct integration gives the covariance as 3h⁴K+6h²K²+6K³. Thus one cannot assume that only three cross contractions matter when the exterior forces a nonzero field. Similarly, the rare-field comparator h_face=±√m f_face with total probability 2^(−m), aligned identically in two cavities, and zero otherwise (f from the noncommuting boundary example) has bounded exponential moments and τ=m 2^(−m) per active face, yet determinant covariance 144m³2^(−m). This reproduces the τ log² scale up to constants from only the available generic moments. It is not a claim that Wilson realizes this shared distribution. Commuting/one-color Maxwell fields kill the determinant entirely; this result does not exclude softened gapless spectra, hidden low states, or slow neutral transmission of other observables.

## Physical limits

Separated **thermal** curvature commutator covariance now tends to zero for growing lattice distance (with chart sizes H as above); the common-cavity Gaussian conditional part can include a d^(-12) cutoff-free contribution, but also lower-degree terms and an error/plateau not shown summable at physical scale. In the logarithmic coupling regime the fixed physical side is not reached, and even for widely separated disjoint cavities the proved bound supplies a small **separation-independent** error, not physical decay. The exact signed commutator is only one part of the Wilson local contact calculation; the directional remainder, native source membership and physical amplification remain unpaid. In particular there is no bound on the missing stress-trace inverse moment or the common gap. A continuation needs a Wilson-specific cancellation or summable estimate for the covariance of the exterior determinants rather than improving this already shrinking microscopic exponent.

Verification: 3,298 exact integer diagram and rare-scale checks, plus the analytic uniform chart, color-factorization, and moment arguments. No full-field simulation or separate mathematical referee review claimed.
