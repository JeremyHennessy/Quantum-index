# Continuous plaquette phase probes and small windows on an actual Wilson cut

December 3, 2026. On a genuine Wilson middle slice, independent conditional heat-bath pivots give a quantitative **oscillatory** suppression for gauge-invariant plaquette real-trace probes. It transfers to the full original low-energy operator and to complete signed source windows without a coincident moment. A corresponding aggregate small-window bound controls attempted concentration of these thermal readings. This does not estimate the low-frequency native scalar stress trace or close the inverse moment.

## Uniform projection of the true compact one-link bath

Let q in S³ have actual conditional vMF density proportional to exp(b c·q), with 0<=b<=6 beta and |c|=1; a left/right translate or inverse retains this form. For x=Re q, integrating the remaining two-sphere latitude yields
```
p(x) proportional to exp(b c_0 x) sinh(v sqrt(1−x²))/v,
v=b|Im c|,
```
where at v=0 read the limit sqrt(1−x²). This uses the standard [spherical integral](https://dlmf.nist.gov/10.32.E2) (or integrate a single uniform coordinate of S²). For v>0 the function log sinh is increasing concave on positive arguments and the radius sqrt(1−x²) is concave; hence p is log-concave on (-1,1), also in the limiting case. It vanishes continuously at both endpoints for each finite bath.

Its uniform sup bound is C(1+b). For details, the density with respect to Haar is <=C(1+b)^(3/2) exp(−c b dist(q,c)^2). For r=arccos x the latitude has area at most C R² inside any cap of radius R about c, as in the [known folded-angle bound](2026-12-03-actual-adjacent-cut-gauge-distance-obstruction.md). Shelling in units 1/sqrt(1+b) shows the marginal density of r is <=C sqrt(1+b); its other global bound using the whole latitude is <=C(1+b)^(3/2)sin²r. Divide by sin r to obtain the x density, taking the first bound if sin r>=1/sqrt(1+b) and the second otherwise. Compactly, p has total variation at most 2M for M=||p||_infty, so its characteristic function obeys |φ(τ)|<=2M/|τ| by integration by parts.

For completeness this can be used at all frequencies. A log-concave probability density of maximum M has a half-height interval of length at least c/M: extrapolate the concavity of log p from a mode to the two half-height endpoints to bound both tail integrals by a fixed multiple of M times that interval's width. Choose a shorter interval of length c'/M inside it. For |τ|<=4M,
```
1−|φ(τ)|²= E[1−cos(τ(X−X'))] >= c τ²/M²
```
by integrating over the square of that shorter interval, where p>=M/2 and the phase is within a fixed small range. For |τ|>=4M use the variation estimate <=1/2. Therefore uniformly in the conditional exterior and bath orientation,
```
|φ(τ)| <= exp[−c min((τ/(1+beta))², 1)],
|φ(τ)| <= C(1+beta)/|τ| .
```
These are conditional genuine compact Fourier bounds, not Gaussian approximations or Peter–Weyl label cutoffs.

## Actual two-step oscillatory and small-window insertions

Choose m distinct spatial faces with one pivot each in the intermediate slice of two genuine blank normal transfer steps. Pack them so no full 4D action plaquette contains two pivots; all the other edges of each observed face are inactive. In the true kernel T² fix the two endpoint slices and freeze the other links, including the temporal-normal gauge variables. The pivot conditional then factors exactly into the genuine one-link baths. Each x_p=Re U_p is the scalar component of a translated or inverted pivot. For F=exp(i Σ_p τ_p x_p), conditional independence before averaging the frozen variables gives the exact positive-kernel domination
```
| (T M_F T)(U,V) |
 <= exp[−c Σ_p min((τ_p/(1+beta))²,1)] · T²(U,V).
```
This can yield exponential loss with m for frequencies of thermal order or larger, or a sum-of-squares cost for weaker phases. For the complete physical low band P with T/Λ eigenvalues >=exp(-a E_*), use the two inverse band powers to obtain
```
|| P M_F P || <= exp(2a E_*) · exp[−c Σ_p min((τ_p/(1+beta))²,1)].
```
This is an operator norm on the compressed physical band; the complex multiplier is not a PSD deletion indicator. In a compatible original period with N/2 even, the S_(N/2) alternating trace compares the marked two-step operator to T² at the same period. The full native signed S_4 windows and the required complementary blank allocations can therefore be left untouched. The bound applies to the declared oscillatory phase, not to a generic signed source whose full stencil overlaps it.

A non-oscillatory corollary: given the same frozen data, the m-term sum S=Σ x_p has density sup <=C(1+beta)/sqrt(m). Indeed its characteristic function is the product of the conditional φ_p, bounded on |τ|<=C_1(1+beta) by the summed small-frequency estimate and outside by [C(1+beta)/|τ|]^m. Integrate over τ with C_1 sufficiently large; the tail is harmless for m>=2, and m=1 uses the marginal directly. Thus the probability of any interval of width l is <=min(1,C l(1+beta)/sqrt(m)). This uniform bound inside the actual two-step kernel gives the same factor for the positive interval selector against T². The exact low-band and original signed-source comparisons follow as above; the bound does not assume spatial endpoint independence.

## Scope and next useful step

The result rules out perfect concentration of these microscopic thermal aggregate readings and suppresses prescribed high-frequency information even in the actual low transfer band. It does not bound the **low-frequency centered conditional predictor** of the complete physically normalized source, nor the sum of its correlations across increasing physical distance. A native polynomial trace can live entirely in that unpaid part. No inference of a threshold, mass gap or manuscript novelty. Independent internal review checked the marginal, intermediate-slice bath and even same-period allocation. [392 finite checks](verify-continuous-oscillatory-plaquette-cut.mjs) verify scalar and block factors only.
