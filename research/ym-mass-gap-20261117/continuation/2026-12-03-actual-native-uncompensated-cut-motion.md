# Ordinary deformation of the complete normalized Wilson cut trace

December 3, 2026. For the [same balanced site-cut native source and Haar-preserving flows](2026-12-03-actual-native-unsmoothed-cut-deformation-bound.md), the conditional trace itself is stable in its **original, uncompensated** L² measure. The one remaining factor here is only logarithmic in the raw pointwise source envelope. This closes the denominator estimate for these specified small boundary motions, not for arbitrary neighboring cut data, center repairs, or the actual all-level blocking.

## Exact semiconvex likelihood at the original cut

Fix the actual periodic Wilson law, complete antipodal site cuts B, and a real signed native source F with full strict-interior support and the positive blank clearances of the preceding proof. Write K for the positive unmarked half-kernel, N_F for the signed half-kernel, Z for the original partition, h=N_F/K and μ=K²dH/Z. Pick an allowed Haar-preserving active-link flow φ_t with velocities frozen along its fibers and squared budget V; for two cuts use the separate endpoint flows and blank steps stipulated previously. Put b=βV. The case b=0 is trivial. At each point x of the two-cut Haar reference consider f_x(t)=log K(φ_t x). In the strict half, write W_x(t,U) for the actual real log weight with the cut moved and all other variables fixed. The bounded-incidence Wilson estimate |W″|≤Cb holds along the full real flow (at each end only the incoming face and cut half-action terms touch that cut). Differentiating the positive integral gives the exact identity
```
f″(t)=E_t W″ + Var_t(W′) ≥ −C b .
```
This is a lower bound only; no uniform pointwise upper on conditional score variance or on general relative kernels is used.

Write s=X log K for the true cut score in that direction. On each sign event |s(x)|>u√b, use the real shift ±b^(-1/2) pointing toward increasing f. Semiconvexity gives K(x)≤e^(−u+C) K(φ_(±b^(-1/2))x). Integrate its square over each event and use Haar preservation of the separate real shifts. This gives the exact-period bound
```
μ(|s|>u√b) ≤ 2 exp(−2u+C).
```
It is a directional score tail, not a cut-uniform likelihood bound for arbitrarily many coordinates.

For real t put θ=|t|√b and Δ_t(x)=log K(φ_t x)−log K(x). For t>0 the two semiconvex inequalities are
```
t s(x)−Cb t² ≤ Δ_t(x) ≤ t s(φ_t x)+Cb t² .
```
A large negative Δ forces the negative score tail at its start; a large positive Δ forces the positive score tail at its end. On the latter event K(x)²≤K(φ_t x)², so changing variables to the end pays that tail in the original μ. Reverse directions for negative t. Consequently for both signs and every u≥0,
```
μ(|Δ_t|>Cθ²+θu) ≤ C exp(−2u).
```
In particular no pointwise denominator substitution is being made.

## Source tilt and logarithmic cost, not multiplication by the raw norm

Let M=||F||∞ at the actual finite cutoff, so |N_F|≤M K pointwise by the original half-law (no sign assumed). Put m=||h||_(2,μ) and choose any m_*≥m, m_*>0. The positive source measure ν=|N_F|²dH/Z has mass m²; it need not be normalized. Its mass on an excursion event above is at most C M²e^(−2u). Thus ν/m_*², adding missing mass at value zero when estimating |Δ_t|, has an exponential tail after the threshold u₀=O(1+log_+(M/m_*)). Set L_F=1+log_+(M/m_*). Let a nonnegative variable W have tail min(1, C exp(−2v)) at v≥0. In the tail comparison |Δ_t| is bounded in distribution by Cθ²+θ(C L_F+W). For θ below a fixed constant, use |e^z−1|≤|z|e^|z| and integrate the exponential tail to obtain
```
(∫ |e^(Δ_t)−1|² dν)^(1/2)
 ≤ C θ L_F exp(C θ L_F) m_* .
```
Indeed the exponential moment of W times any fixed quadratic polynomial is uniformly bounded for 2θ≤1. The analogous score estimate is ||s h||_(2,μ)≤C√b L_F m_* by integrating the earlier score tail. A fixed nonzero reflected anchor permits choosing m_*=m; choosing m_* bounded above and ≥1 gives an absolute estimate even for sources whose reflected norm vanishes. A zero source incurs zero error.

## Ordinary L² stability for the full signed source

Exactly in Haar,
```
K(x)[h(φ_t x)−h(x)]
 = N_F(φ_t x)−N_F(x) + N_F(φ_t x)[K(x)/K(φ_t x)−1].
```
The first term, divided by √Z, is the previously paid **unmodified** compensated-numerator difference, at most Cθ S_F in L². For the second term change variables y=φ_t x; its squared norm divided by Z is ∫|e^(Δ_(-t)(y))−1|² dν(y), the **reverse** increment. Combining the two estimates yields
```
||h∘φ_t−h||_(2,μ) ≤ C θ (S_F + L_F m_*),     θ L_F ≤ c,
||Xh||_(2,μ) ≤ C √b (S_F + L_F m_*).
```
The second line also follows directly from Xh=(XN_F)/K−s h. Both estimates use the original unshifted μ. For two fixed signed projected sources with such rotations, the change in their same-measure covariance is bounded by the two L² errors against the original norms, plus their product; apply the norm-one centering projection. No independence between the two arms' rotated values is required. Ordinary pullbacks are not contractions and these bounds alone do not telescope over arbitrarily chosen sequential flows.

For rotations of order a² on O(a⁻³) cut links, β=O(log(1/a)) gives θ=O(√(a log(1/a))) for bounded t. The certified [native polynomial envelope](2026-12-02-direct-wilson-force-and-slow-update-trace-reduction.md) gives L_F=O(log(1/a)) with bounded m_*≥1, and the actual separated S_F stays bounded on the ordered tail of qualifying fixed geometry. Thus this ordinary deformation error is O(√a log^(3/2)(1/a)), with no smoothing or raw L²/L⁴ moment. A true positive reflected anchor also allows the corresponding fixed-geometry relative comparison. This is precise progress on cut response, not a uniform relative statement as the separation grows.

**Still open:** a lawful physical coupling realizing ordinary neighboring rough fields, arbitrary center repairs of order one, or the complete native nonlinear refinement within this small rotation budget. No switch to a stationary transfer, control of retained long-range covariance, or settlement of the first missing stress-trace moment. Maxwell and logarithmically soft comparators can also have stable small cut motions. Independent internal review checked the reverse-ratio change of variables and the two tail signs. [34,656 finite checks](2026-12-03-verify-uncompensated-cut-score.mjs) support the deterministic score and normalization algebra.
