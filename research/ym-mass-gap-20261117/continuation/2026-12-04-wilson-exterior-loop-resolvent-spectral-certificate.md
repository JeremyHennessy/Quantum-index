# Finite positive probe certificate for the actual Wilson exterior loop score

December 4, 2026 UTC • Track A C/D1 • base `19ff0786b9f3893455d9eb4d7776fa542780621e`. This gives a uniform finite reduction of the [exact exterior loop contribution](2026-12-04-wilson-exterior-loop-energy-maxwell-covariance.md) in the original spectral window, with arbitrary mesh-power approximation error and no growth in total positive weight. It does not give the missing Wilson upper bound on the probes. An exact reflection-positive control also shows why keeping only the *linear* six-loop sum cannot follow from positivity alone.

## 1. Bounded positive transform, including the rare zero-staple region

At the true time slice, put x=|Σ_j A_j|²/16∈[0,1], computed from the same six contractible relative staple loops. Their exact exterior score is L=4β(1−√x). Define a family of spatial-slice multiplication probes for s>0,
```
 H_s = 4β (1−x) s/(x+s).
```
They are local, real, and gauge invariant in the full Wilson law. Since 0≤H_s≤4β(1−x)≤2L, their original thermal Lᵖ norms are bounded uniformly in s on the pages admitting the [original marked-action moments](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times). The simple chord comparison from the [exact loop formula](2026-12-04-wilson-exterior-loop-energy-maxwell-covariance.md) suffices; no independence of loop values or probability bound near x=0 is required.

Subtract the standard scalar integrals for √1 and √x and put s=exp(u). Exactly,
```
 L = ∫_R w(u) H_(exp u) du,             w(u) = exp(u/2)/(π (1+exp u)),
 ∫_R w(u) du = 1.
```
For x=0 the same formula is the direct integral of 4βw(u); for x=1 both sides vanish. Unlike a positive quadrature for √x itself followed by subtraction from one, the **deficit** identity has bounded mass and no large alternating coefficients. The square root is not Taylor expanded around h=4, and no small-staple region has been discarded.

Use a spacing Δ with points kΔ and retain |kΔ|≤T. Put ω_k=Δw(kΔ) and `L_P=Σ_k ω_k H_(exp(kΔ))`. For fixed 0<d<π, on |Im u|≤d the elementary bound |r+x exp(iθ)|≥cos(θ/2)(r+x) (nonnegative r,x) applies to each denominator. It bounds w(u) H_(exp u)/(4β) by C_d exp(−|Re u|/2), uniformly in x, also at x=0. The real-line analytic-strip trapezoid estimate ([Trefethen–Weideman, Theorem 5.1](https://doi.org/10.1137/130932132)) applies uniformly. It can also be seen by contour shifting the Fourier transform to ± id, giving decay exp(−d|ξ|); Poisson summation then bounds the sum of nonzero aliases geometrically. The discarded real samples cost O(exp(−T/2)) for Δ≤1. Applying the same argument to w itself gives
```
  sup_config |L−L_P| ≤ C_d β [ exp(−2πd/Δ)/(1−exp(−2πd/Δ)) + exp(−T/2) ],
  |Σ_k ω_k−1| ≤ C_d [ exp(−2πd/Δ)/(1−exp(−2πd/Δ)) + exp(−T/2) ].
```
Thus for any ε∈(0,min(1,β)] take T proportional to log(2+β/ε) and Δ inverse of a constant times that log. The resulting O(log²(2+β/ε)) probes give sup error ≤ε and total positive weight 1+O(ε/β). At logarithmic running, any chosen mesh power ε=a^q has a polylogarithmic number of probes; the farthest shift parameters may still be very small or large (take them all into account). This says nothing about whether they can be sampled or measured cheaply in the full interacting ensemble. The uniform estimate is stronger than using only a few Lᵖ Taylor terms at typical thermal size when a source carries power-of-mesh amplification.

## 2. No growing coefficient in a same-period window certificate

On the actual compatible Wilson page use A=T_Wilson/Tr(T_Wilson^N)^(1/N), so Tr A^N=1. Use genuine blank powers g,h≥0, g+h=N/2 for the slice mark, with the original positive support. Center every multiplication mark M by its own original-period real mean Tr(M A^N). Its actual signed packet is A^g M_center A^h. Schatten Hölder gives a same-period Hilbert–Schmidt norm at most ||M_center||∞, inserting operator norm for any zero blank power. For any frequency or joint endpoint window with nonnegative multiplier f≤1 in the true spectral matrix-element representation, the square root of its weight is a seminorm in the packet, by applying √f entrywise in the true energy eigenbasis. Let W(M) be this weight. Linearity of centering, the uniform approximation, and the triangle inequality give
```
 |sqrt(W(L))−sqrt(W(L_P))| ≤ 2 ε,
 sqrt(W(L)) ≤ (Σ_k ω_k) max_k sqrt(W(H_(exp(kΔ)))) + 2 ε .
```
This is an exact-original-period sufficient comparison with no endpoint energy cap. It also provides a bound on the error of a mixed signed pairing against another complete packet by Hilbert–Schmidt Cauchy–Schwarz after the same filter, with the other packet's own paid norm. All the window comparisons hold for the *exterior loop contribution*, not automatically for a nonlinear recalibration of the full stress source. A common bound on this finite family of actual Wilson probes, or a bound on their measured Gram matrix, is still missing. A finite-resolution certificate does not exchange the singular physical limit and the spectral sum for free.

## 3. Why testing only the linear aggregate cannot be justified by positivity

Take a three-state finite reversible transfer in uniform measure, with x=(0,1/4,1), v=(3,−4,1), P₀ the orthogonal constant projection, P_v projection on span(v), and P_w the remaining projection. Let A=P₀+(1/4)P_v+(1/8)P_w. It is a strictly positive stochastic matrix entrywise, with strictly positive spectrum; its ground-state time-reflection form is positive. For a vacuum low-energy window containing energy log(4) but not log(8), the centered x has exactly zero weight because v is orthogonal to both x and 1, whereas the centered square root (or deficit) has strictly positive weight (v·√x=−1). This is a counterexample to any low-window domination by just the linear sum based only on reflection positivity, positivity of the transfer kernel, or monotonicity of the scalar function. It is not a Wilson counterexample, and the window here is explicitly vacuum-to-excitation, not an unresolved positive finite-temperature Bohr window.

Internal referee verified the strip bound, positive deficit normalization, the same-period window inequality, and the exact finite control. [Fixture](verify-wilson-exterior-loop-resolvent-spectral-certificate.mjs) uses floating-point checks of the scalar approximation including x=0 and x close to zero, and exact rational checks on the three-state matrix (4,660 combined assertions). The analytic uniform error above, not the numerical fixture, is the certification. No new decay, physical inverse moment or manuscript priority claim. Next seek a Wilson-specific bound uniform over the bounded resolvent probes, rather than assume that a linear loop source controls all nonlinear functions of it.
