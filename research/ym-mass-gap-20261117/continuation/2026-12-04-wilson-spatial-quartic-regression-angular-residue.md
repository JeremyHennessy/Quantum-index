# Spatial quartic regression leaves a real angular residue in the original Wilson law

December 4, 2026 UTC · Track A / C–D1 · base `f896dd11f9b085efaea7d32e3f13afcf44759e6d`. The [temporal quartic regression](2026-12-04-wilson-quartic-exact-temporal-regression.md) leaves an explicit double kinetic defect. Its aligned one-link subtraction does not remove the analogous *spatial* term. In the actual isotropic Wilson law a single spatial mark has an exact separated-kernel reduction to a rotated staple predictor, and the predictor has a quartic angular leading term and a genuine thermal variance floor. This identifies what has to be measured; it does not infer ambient covariance from that local variance.

## Exact original spatial-link integration

Use a nonaliasing actual isotropic compact Wilson page meeting the marked-action moment hypotheses. Take a spatial link e strictly interior to the chosen block, with all its six incident plaquettes inside that block and in a common quaternion chart. The six unit staple targets z_j are fixed in the complement ℰ of e. Set S=Σz_j, λ=β|S|, d=S/|S| when nonzero, y=z_0·d for one reference target z_0, and x=U_e·z_0. At λ=0 take any y∈[−1,1], since the formulas at zero do not depend on it. Let r_j(λ)=I_(j+1)(λ)/I_1(λ); these are the alignment coefficients of the exact conditional von Mises–Fisher law, not approximations for the spatial plaquette marginal.

For f=(1−x²)² the exact harmonic decomposition given each original exterior is
```
E[x|ℰ]=r_1(λ)y,
φ_λ(y)=E[f|ℰ]=(10−5r_2(λ)χ_2(y)+r_4(λ)χ_4(y))/16.
```
Indeed the conditional law is the original central one-link Gaussian-like tilt rotated by d; integration against it multiplies spin-j characters by r_j(λ), by the exact compact central convolution. Insert χ₂=4y²−1 and χ₄=16y⁴−12y²+1. In the aligned reference law at strength λ let γ(λ)=Cov(f,x)/Var(x), the exact temporal-style regression slope used at this effective strength. It is uniformly bounded, including at λ=0: the covariance secant identity with an independent second x bounds its magnitude by Lip(f)·Var(x). Define the actual locally weighted spatial mark
```
H=f−φ_λ(1)−γ(λ)(x−r_1(λ)).
```
Its separated replacement is exactly
```
R=E[H|ℰ]=φ_λ(y)−φ_λ(1)−γ(λ)r_1(λ)(y−1).
```
For every partner not using e, including a true reflected section where supports qualify, H−R has exactly zero mixed pairing. If the entire star, exterior coefficient support and mark fit the original block with e strictly interior, the zero conditional term has zero endpoint-fixed kernel by local Gibbs factorization. No independence across exteriors, changed action, or subtraction of R itself is justified. This particular mark is an aligned effective-strength comparator and is not the chosen native stress correction.

## Quantitative angular term on the actual law

Taylor division is exact:
```
φ_λ(y)−φ_λ(1)−φ_λ'(1)(y−1)
  =(1−y)^2 [r_4(y²+2y+3)−(5r_2+3r_4)/4],
φ_λ'(1)=(5/2)(r_4−r_2).
```
As λ→∞, φ_λ'(1)/r_1=−20/λ+O(λ⁻²) from fixed-label Bessel expansion, and γ=−20/λ+O(λ⁻²). For the latter use E(1−x)^k=λ^(−k)[(3/2)_k+O(λ⁻¹)] at fixed k, by expanding the radial Haar factor after scaling, then use f=(1−x)²(2−(1−x))². Hence for λ≥3β the square coefficient differs from 4 by O((1−y)+β⁻¹), and the discrepancy of linear coefficients is O(β⁻²).

Let h_j=1−U_e·z_j in the actual original field. Deterministically 1−y≤CΣ h_j: if |S|≥3, use squared triangle inequality via U_e and 1−U_e·d≤Σ h_j/|S|; if |S|<3, Σ h_j≥3. The original marked moments then give ||1−y||_p≤C_p/β, and Pr(|S|<3)≤C exp(−cβ) by the original exponential marked estimate. With bounded γ and bounded compact characters on the exceptional set, the actual original-law estimate is
```
|| β² R − 4[β(1−y)]² ||_p ≤ C_p/β,          fixed finite p≥1.
```
It applies to the genuinely retained angular term, not to a fresh free ensemble. For a separated partner G without e, the normalized-by-β² replacement error is bounded in pairing by C β⁻¹ ||G||₂; the full physical multiplier must still be paid. A log-coupling power error alone does not pay a^(−4).

## Nonconstant retained mark, with exact local limitation

Pick an alternate e-star face and its opposite parallel edge f*. Nonaliasing ensures it occurs in only that one e-star target and not the reference target z_0. In the original law condition on ℱ, all links except f* (this **includes** the actual original e). In the reference frame z_0=1, z_1(f*) is a Haar-preserving quaternion isometry of f*, while the other z_j are fixed. The conditional law of z_1 is the actual compact one-link tilt with six unit targets in that frame. A ℱ-measurable event of probability at least 1/2, uniformly at large β, has all fixed e-star targets and all six fixed targets of f* within C/√β of 1. To show this, use a fixed large threshold in the original marked moments for the e and f* stars. The *original draw* makes each chord small with this probability, hence demonstrates closeness of the fixed targets by triangle inequality via U_e and the original z_1. The event used for conditional integration is defined by verified fixed targets, not by the random original f* or by a biased conditional mark. On this event the sum of the six f* targets has norm ρ∈[5,6] and center near 1.

Conditioning on ℱ there, the actual positive near-axis cap chart gives √β Im z_1 equal to a bounded shift plus an isotropic Gaussian vector X with covariance I/ρ up to o(1) in fixed polynomial moments, uniformly over the bounded shifted targets. This follows by setting the rotated coordinate w=(sqrt(1−|u|²/β),u/√β), using e^(βρ Re w) times the Haar cap density, and paying all other cap and antipodal contributions by the exponential loss in Re w. The real sum of the six e-star targets tends to 6, so
```
4[β(1−y)]² → |b+X|⁴/6⁴
```
in the corresponding fixed moment comparison, for bounded ℱ-dependent b. The normalized moments of the rare cap complement remain negligible even with the β² factor. The centered Gaussian polynomial has coefficient 1/6⁴ on the unnormalized fourth Hermite polynomial of its first coordinate, independent of b. Thus its conditional variance is at least 4! ρ^(−4)/6⁸. Integrate the good-event lower bound and use the preceding original-law O(β⁻¹) L² approximation:
```
E Var(β² R | ℱ) ≥ c >0 .
```
So the surviving predictor cannot be replaced by a constant with negligible thermal L² error. The very innovation used in this lower bound, however, is itself killed by conditioning on ℱ when a separated partner does not use f*. This is **not** a separated covariance lower bound. The true remaining task is the correlation of the retained angular predictors after shared exterior information is integrated, with the full temporal and spatial signed coefficients and physical normalization. No inverse moment, native identification or mass gap follows.

[Exact fixture](verify-wilson-spatial-quartic-regression-angular-residue.mjs) completed 1,890 rational checks of character division and the fourth Hermite lower variance. The Gaussian cap comparison follows analytically; no independent Wilson samples are claimed. A separate internal review checked the slope, actual good-event conditioning geometry, and limits on separated interpretation. No external review, deployment or frozen manuscript edit.
