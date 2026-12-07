# Full area-normalized neutral response and uniform Wilson derivative tail

December 7 UTC · Track A C/D1 · additive interacting calibration. The [closed-sphere result](2026-12-07-wilson-sphere-neutral-physical-source.md) established a positive two-label lower bound but did not control the area-normalized source on the full, growing representation spectrum. This note pays that tail and gives the actual continuum value on closed connected orientable regular surface cellulations, including the torus.

## Claim

Let g≥0 be genus, F the face count, τ=F/β, and H_p=1−Re U_p the literal SU(2) Wilson score. Fix 0<T₀≤τ≤T₁<∞. Uniformly for distinct faces p,q and every fixed genus (indeed with a uniform error constant across g≥0),
```
Cov(β²H_p,β²H_q) = Var_(μ_(g,τ))(λ_n) + O_(T₀,T₁)(β⁻¹),
μ_(g,τ)(n) ∝ (n+1)^(2−2g) e^(−τ λ_n),     λ_n=n(n+2)/2.
```
This is a whole-source area derivative, not a truncated label diagnostic. The result keeps the undifferenced score and does not assume common conditional-label velocities are bounded. As τ→∞ **after** the mesh limit, the continuum variance is
```
(9/4) 2^(2−2g) e^(−3τ/2) (1+O(e^(−3τ/2))).
```
Thus fixed-area transmission persists, but it is not an infinite-area plateau. No four-dimensional lattice, physical stress renormalization, or mass-gap statement is implied.

## Exact all-label derivative estimate

The surface character computation in the previous note applies with Euler characteristic χ=2−2g: after one-face normalizations, Z_red=Σ_(n≥0)(n+1)^χ r_n^F, r_n=I_(n+1)/I_1. Off-diagonal differentiation gives the w-weighted variance of β² ∂β log r_n as before. This surface formula comes from pairing each regular edge and counting vertex loops; the heat-kernel representation is not substituted for Wilson at finite β.

For k≥1 set m=k+1/2 and t_k=I_(k+1)/I_k. By the [Bessel integral representation](https://dlmf.nist.gov/10.32.E2), t_k=1−E[Y]/β where Y=β(1−x), whose density is proportional to
```
y^(m−1) e^(−y) (1−y/(2β))^(m−1) 1_(0<y<2β).
```
Relative to Gamma(m,1), the extra factor is nonincreasing, so E Y^j≤(m)^(rising j) for every j≥0: the covariance of any increasing function and this decreasing weight is nonpositive by polarization with an independent copy. Integration by parts with y^j(2β−y), j≥1, has zero boundary terms and gives
```
2β (m+j−1) E Y^(j−1) − (2β+2m+j−1) E Y^j + E Y^(j+1) = 0 .
```
For j=1 this implies 0≤β(m−E Y)=m E Y−(1/2)E Y²≤m². For j=2 and using the preceding bound,
```
|E Y²−m(m+1)| ≤ C (1+m)^3/β .
```
Indeed subtract (m+1)E Y first by the displayed identity and bound E Y²,E Y³ by their gamma moments, then compare E Y to m. Hence for every k, not only for k≪β,
```
0 ≤ β²(t_k−1+m/β) ≤ m²,
β²(t_k−1+m/β) = m(m−1)/2 + O((1+m)^3/β).
```
The derivative recurrence β²∂β log r_n=β²(t_(n+1)−t_1+n/β) cancels the large first-order terms exactly. In particular, at all n its absolute value is ≤(n+3/2)²+(3/2)², and its error against λ_n is ≤C(n+2)^3/β. No derivative of a fixed-label asymptotic remainder is used.

## Taking the complete limit with error

The earlier Riccati bound still gives r_n^F≤exp(−c_(T₀)n). For n≤⌊√β⌋ and sufficiently large β, the first all-label bound and expansion of log t_k give |log r_n+λ_n/β|≤C(n+2)^3/β², by summing O(k²/β²). Both F log r_n and −τλ_n are ≤−c_(T₀)n, so the difference of their exponentials is ≤C_(T₁) (n+2)^3 exp(−c n)/β. For larger n use the separate exponential bounds. Since (n+1)^χ≤(n+1)² and both partition sums are at least one, summing with the all-label polynomial bounds gives O(β⁻¹) for normalizer and both derivative moments. This also gives the claimed variance error uniformly on the stated compact interval. At large τ the continuum pair-variance identity has leading contribution only from n=0,1; next nontrivial exponent is λ₂=4, while normalizing contributes a relative O(e^(−3τ/2)). This proves the stated leading coefficient and limit order.

## Verification and next direction

The companion script checked 3,318 items: independent transformed Simpson integrals for the first moments versus Bessel continued fractions, the moment recurrence, all-label inequalities on finite ranges, and complete normalized variance at four genera and several areas. These are numerical checks of estimates proved above. At τ=1 the continuum sphere result is about 1.499936, the torus about 0.555801. Only the solvable model has a controlled full spectral sum. The moment technique distinguishes two different obligations: local score differentiation through a growing sector sum and suppression of the surviving sector itself. The next batch should return to four-dimensional magnetic coupling and determine whether the native retained source has a comparably uniform derivative charge on a positive physical sector weight. Do not infer either such a representation or its tail from the surface calculation. No scientific priority claim.
