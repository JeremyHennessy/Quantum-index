# Holomorphic stability for a complete signed native packet under blank-gap magnetic marks

December 3, 2026. On the original periodic Wilson page, a complete normalized signed source pair has a quantitative weak-tilt stability bound with no coincident source moment. It uses actual spatial magnetic marks in unused blank gaps and pays their total absolute strength. It permits dense small marks at fixed total strength, but does not control full-strength dense changes or establish long-distance decay.

## Actual source and marking conditions

Use the native isotropic Wilson transfer on compatible periodic regulators and its original partition Z_N. Keep the two complete short signed packet windows, and one-sided pads providing their genuine separated [four-source Schatten budgets](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md), entirely untouched. Let q_F,q_G be their original normalized S_4 norms. Mark spatial face insertions in unused genuine blank **whole steps**, without borrowing the paid source pads. A mark at a left site endpoint must have the required clearance from the source windows, and different occurrences mean different spacetime faces. Use real weights w_f and put V=β Σ_f w_f h_f, S=Σ_f |w_f|. The factor exp(z V) modifies the actual Wilson action; the source stencils and their normalization remain at the original parameters and are NOT differentiated.

## Native same-period comparison

For step j put Y_j=β Σ_(f in j)|w_f|h_f>=0 and s_j=Σ_(f in j)|w_f|, and let T_j(z) be its marked Wilson kernel. For small fixed δ allowed by the [original marked moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) and |z|S<=δ, the complex absolute kernel is bounded by the real tilted kernel with exp(|z|Y_j). Repetition in the **original even** Schatten cycle bounds ||T_j(z)||_(S_N)/Z_N^(1/N) by exp(C|z|s_j). Use the alternating trace of T_j(z) and T_j(z)*, with no positivity of either complex kernel or the signed source. Repetition may duplicate a spatial mark at a reversed seam at most a fixed number of times, accommodated by the strict per-face tilt margin in the marked moment. There is no general appeal to pointwise order of Schatten norms.

For s_j>0, |exp(z V_j)−1|<=|z|Y_j exp(|z|Y_j) and Y_j<=C_δ s_j exp(δY_j/s_j). The extra real per-face tilts |w_f|/s_j sum to one and stay within the marked comparison after choosing δ small enough for both terms and seam collisions. Thus
```
||T_j(z)−T||_(S_N)/Z_N^(1/N) <= C |z|s_j exp(C |z|s_j).
```
A step with s_j=0 is unchanged. Telescope the marked steps inside the original trace. Assign S_4 to the unchanged native sources, S_N to each changed true whole step and S_(N/l) to each remaining native blank run of length l. The reciprocal exponents add to one. Hölder on that single original thermal page gives
```
|C_num(z)−C_num(0)| <= C q_F q_G |z| S exp(C|z|S),
```
where C_num is the signed numerator divided by original Z_N. No four-source comparison at an altered coupling and no coincident source moment is used.

## Normalized source and a real connected-response bound

The exact tilted partition relative to the original is R(z)=E_W exp(z V). Apply the original marked moment directly to Y=βΣ|w_f|h_f and use |exp(z V)−1|<=|z|Y exp(|z|Y), with the same Y<=C_δ S exp(δY/S) trick. This gives |R(z)−1|<=C|z|S exp(C|z|S). Therefore R has no complex zero for |z|S<=c with fixed sufficiently small c. On that disk division yields
```
C(z)=C_num(z)/R(z),     |C(z)−C(0)| <= C q_F q_G |z|S.
```
For S=0 the functions are unchanged. Cauchy's inequality gives |C^(j)(0)|<=C q_F q_G j! (C S)^j for j>=1. In particular |Cov_W(FG,V)|<=C q_F q_G S. If F,G are centered at the baseline, that is the derivative of their connected expectation, because the derivative of the product of their individual means there is zero. One may also estimate separately marked means by their own compatible S_4 block and blanks if centering across z is needed. No stationary substitution has been made.

This bound is uniform through qualifying ordered cutoffs when the separated source budgets and S stay bounded, but does not alone establish convergence of the entire analytic family with moving supports. As a basic abstract control, a completely coherent nonnegative mark variable repeated m times in a symmetric two-state mixture has partition exp(z m/2)cosh(z m/2), with complex zeros at distance pi/m. Thus positivity and individual exponential moments alone do not pay a square-root mark price. That model is not a claim about a connected Wilson phase. The missing improvement is a true connected cumulant or centered response estimate in the retained interacting state. There is no full-strength dense error, no fixed-physical separation decay and no stress-trace moment. Internal independent review checked exact blank allocations, even Schatten domination and partition normalization. [17,875 finite checks](verify-native-signed-weak-magnetic-stability.mjs) are algebraic controls only.
