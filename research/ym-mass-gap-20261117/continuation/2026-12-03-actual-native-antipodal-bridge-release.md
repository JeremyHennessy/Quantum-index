# Physical trace on an actual periodic bridge: averaged cut-link release

December 3, 2026. This lifts the older [periodic paid-probe innovation estimate](2026-12-02-periodic-wilson-bridge-time-averaged-innovation.md) to a **complete normalized native source**, with no raw coincident L² or L⁴ input. It does not replace the finite-period path by its stationary vacuum. The bound is on the covariance removed by one declared omitted link per launch, not the covariance that remains under all retained cut data.

## Exact source normalization and bridge

Take an even actual Wilson period N and complete antipodal transverse cuts W=U_0=U_N and Q=U_(N/2), using a spatial propagation axis if testing the scalar channel. Take each real normalized native source F,G with its complete stencil in the open half (N/2,N) and fixed positive physical clearance from both cuts. Their conditional projections g_F(W,Q)=E[F|W,Q] and g_G are exactly paid in L² by their own separated reflected pairings at that page: the real one-half density denominator cancels against the squared equal cut kernel. See the [equal two-plane identity](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md) and [signed bare-cut test](2026-12-02-positive-spatial-bare-cut-trace-moment.md). In particular this applies to an exactly signed native displacement difference, not just a positive insertion. The budget can use their projected means subtracted, with smaller norm. No unbalanced slab comparison is made.

Given W, the original path up to N is an actual time-inhomogeneous Markov bridge of the Wilson transfer, normalizer T^N(W,W). For k=0,…,N/2 let f_k=E[F|W,U_k] and g_k=E[G|W,U_k]. By exact Markov separation these are the backward propagated g_F,g_G, not uncontrolled raw source functions. Terminal norms are the genuine antipodal reflected norms above. On a contiguous launch window of M freely integrated adjacent pairs within (0,N/2), pick one declared spatial link e_k per later slice. Let E_k be conditional expectation onto H_k=(W,U_k without e_k) in the **original** law.

## Full local comparison without truncated endpoint norms

At a launch pair (U,V)=(U_k,U_(k−1)), with W fixed and both slices freely integrated, the exact two-slice marginal has two separate gauge-invariant endpoint messages times T(U,V). After absorbing the relative temporal gauge into V, use the raw product kernel of exp(β U_l·V_l) at fixed W. The U marginal and squared difference of separately gauge-invariant functions f_k(U,W), f_(k−1)(V,W) are unchanged by this gauge average; no claim is made that the raw and gauged laws agree on arbitrary joint-coordinate conditional tests. Freeze only H_k, **not** the earlier slice complement. Then x=U_e,y=V_e have density proportional to α(x)γ(y)exp(β x·y); the earlier complementary variables carry no further information about x conditional on (y,H_k). All interactions in the two actual spatial messages remain; no new independence of spatial cells is asserted.

The log four-point cross-ratio is at most 4β. For either conditional direction, the total variation between any two rows is therefore at most tanh β. Indeed the normalized row likelihood ratio has range ratio at most exp(4β); if its endpoints are a≤1≤b, the variation is at most (1−a)(b−1)/(b−a), optimized at a=exp(−2β), b=exp(2β). Each direction contracts oscillation by tanh β. The self-adjoint positive round trip then contracts centered L² norm by at most tanh² β: apply its oscillation bound to arbitrary powers of bounded centered functions, use the spectral theorem on each resulting spectral measure, and extend by L² density. Hence residual conditional variance after revealing y is at least sech² β of variance before revealing it. Bound by the squared difference from the particular earlier predictor f_(k−1), and use its separate gauge invariance to return to the original path:
```
||(I−E_k)f_k||² ≤ cosh² β E|f_k−f_(k−1)|²
                 = cosh² β (||f_k||²−||f_(k−1)||²).
```
This uses actual conditional variance given H_k, not the smaller variance after also freezing earlier complementary links. The same reasoning gives the bound for g_k.

## Source-relative, same-period loss of covariance

Summing the telescope over the launch window and using the exact terminal L² bound gives
```
(1/M) Σ_k ||(I−E_k)f_k||² ≤ (cosh²β/M) ||g_F||².
```
For deterministic nonnegative normalized launch weights bounded by C/M the same bound holds with C. At each k,
```
Cov(f_k,g_k) − Cov(E_k f_k,E_k g_k)
   = E[(I−E_k)f_k (I−E_k)g_k].
```
Weighted Cauchy–Schwarz therefore bounds the weighted **sum of absolute decrements** by (C cosh²β/M)||g_F||||g_G||. This is relative to the **actual** paid separated norms and does not spend any unknown coincident source norm. For a fixed positive physical launch interval M≍a⁻¹, under the pinned logarithmic running β/log(1/a)→s=11/(3π²)<1/2, the cost is O(a^(1−2s+o(1))) at the stated fixed page before any volume limit. Even without this running the finite-period bound holds. It extends to signed deterministic launch weights using their absolute max and the sum of absolute decrements.

This estimates what the original retained cut covariance loses under these declared local omissions. It is not an upper on Cov(E_k f_k,E_k g_k), not a claim for a preselected single lag without averaging, and not the full covariance of F,G. Both sources are in the far common half; the terminal projected fields have overlapping support on complete cuts. Integrating the earlier complementary coordinates can induce a joint multi-link message, so there is no scale-free dense tensorization; the combined cross-ratio can instead cost exp(4β times the number of active links). Generic gapless and Maxwell mechanisms can retain coherent information while paying this bound. Nothing here discards neutral correlations, estimates the first missing inverse moment, or changes the earlier exact limitations of thin corridors. Next: seek an estimate on the retained complete-cut conditional mean itself, not more single-link removals.

Independent internal review verified the exact gauge-pair scope, variance ordering and projected-source normalization. [Fixture](2026-12-03-verify-native-antipodal-bridge-release.mjs) verifies 2,520 finite checks of the bridge telescope, summed projected covariance loss in a simple positive transfer model, not a simulation of Wilson.
