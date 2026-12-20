# Sharp Wilson action capacity of a continuous projected ribbon

Track A C/D1 · base `6712047bb3257f3a4b31f16702959b4a7fff5f71`. The previous projected ribbon bound pays discrete center transmission. It does **not** create a large energetic barrier for continuous holonomy along the retained ribbon: in the original compact Wilson action, an order-one *projected* winding class can be present along a fixed physical time interval in a tube of fixed transverse lattice width, with exactly trivial projected end collars, at bounded bare action cost along logarithmic β. A matching lower bound is valid against arbitrary non-Abelian competitors and arbitrary lift signs. This is a sharp variational obstruction to using a diverging deterministic action price alone, not an occurrence-probability or normalized stress estimate.

## 1. Geometry and result

Use the original four-torus with spatial periods L₁,L₂,L₃. On one time arc of length N, prescribe two projected collars to be identity on their links and take the free window between the collars as t=0,…,N (with a harmless constant-fraction zero margin inside it). Assume N,L₁,L₂,L₃ are comparable, with comparison constants fixed; let R be a fixed small fraction of min(L₂,L₃,N), large in lattice units. On each t in a fixed central proportion of this interval and every transverse (y,z) in the square of radius w≤R/4, prescribe the SO(3) rotation angle of the spatial direction-1 winding loop to be 2θ, with 0<θ≤π/4. Here the gauge-invariant scalar used below is its **half** principal rotation angle u∈[0,π/2], so the plateaux are u=θ. No gauge-frame, parallel-transport or sign data are prescribed in this tube. One may alternatively prescribe the specific Cartan projected links from the explicit construction, including the smooth time ramps: this stronger condition has the same bounds. The other arc may be arbitrary.

For the exact Wilson excess above the all-flat minimum, Sβ=β∑p(1−Tr Uₚ/2), let Iβ be its infimum over these constraints. Then
```text
c β θ² N / {L1 [1+log(R/(w+1))]}
  <= I_beta <=
C β θ² N / {L1 [1+log(R/(w+1))]} .                    (1)
```
Here c,C depend on the fixed geometric ratios, not on the UV cutoff or the lifts. On a fixed physical torus with spacing a, β proportional to log(1/a), and w fixed (or growing like a^{-η}, η<1 fixed), both bounds are order θ² as a→0. For a fixed positive physical transverse width within the above geometry, the same minimum is instead of order βθ². A bare counting of links on a large ribbon misses this distinction. This is distinct from the fixed full-boundary classical minimum in the [original Schrödinger-functional construction](https://arxiv.org/abs/hep-lat/9207009): here the prescribed continuous source is an internal codimension-two winding tube with unchanged flat end collars, and the cost is logarithmically reduced by transverse spreading.

## 2. Non-Abelian lower bound, without choosing an alignment

For every t,y,z compare the winding direction-1 loops based there and at the adjacent transverse site (direction 0,2 or 3). Via the corresponding short links, transport the second loop to the starting base point. Telescoping around the adjacent strip expresses the relative holonomy as a product of conjugates of its L₁ original plaquette matrices, possibly inverted. The bi-invariant SU(2) angle distance is invariant under conjugacy and inversion, and |Δu| is bounded by the group distance: the SU(2) class angle is the distance to I, and its minimum with the distance to −I is the distance to the set {I,−I}. Hence |Δu|≤∑ strip αₚ, where αₚ∈[0,π] is the full SU(2) angle of the original signed plaquette. Since 1−cos α≥2α²/π², Cauchy–Schwarz gives a strip price at least (2(Δu)^2/(pi^2 L_1)). Every distinct nearest-neighbor edge in the three-coordinate t,y,z box uses a disjoint strip of plaquettes, so
```text
S_beta >= (2 beta / (pi² L1)) sum_(edges of [0,N]×T²) (Delta u)².    (2)
```
This controls a genuinely gauge-invariant continuous observable under the original compact action, even for rough non-Abelian fields and negative traces. The cut-collar constraint makes u=0 at the two time ends; it does not rely on all links being small.

For the transverse square average ā_w v on each t, Cauchy–Schwarz in Fourier space, using transverse normalized eigenmodes, gives
```text
|avg_w v|² <= G_w [sum_(transverse edges)|Delta v|² + N^(-2) sum|v|²],
G_w = 1/(L2 L3) sum_k |A_w(k)|²/(N^(-2)+lambda_perp(k)).
```
Here λ_perp is the standard nearest-neighbor Laplacian symbol and A_w the Fourier transform of the normalized square indicator; the mass is only a device in this deterministic inequality. The zero mode is O(1) by the comparable sides. For centered integer frequencies with j=max(|k₂|,|k₃|)≥1, the eigenvalue is bounded below by c j²/N², there are at most Cj frequencies, and the geometric-series formula gives |A_w|≤C min(1,N/[(w+1)j]) from the coordinate of largest frequency. Sum the harmonic series up to N/(w+1) and the cubic tail afterwards to obtain (G_w≤C[1+log(R/(w+1))]), with comparable scales absorbed in C. Sum the point-evaluation inequality over t; time Dirichlet Poincaré pays (N^{-2}sum u^2) by C∑|Δ_t u|². The ā_w u=θ plateau lasts at least cN. Insert this into (2) to prove the claim without a restriction to Cartan competitors, or any best-lift assumption.

## 3. Matching compact upper construction

Keep all links except direction 1 equal to identity and put
```text
U1(t,x1,y,z) = exp(i sigma3 theta f(t) phi(y,z) / L1)
```
in the chosen arc, identity in the other arc. Choose f equal to zero near the collars, equal to one throughout the specified plateau, with ∑f²≤CN and ∑(Δf)²≤C/N. Choose φ=1 on the transverse inner square (take at least radius 1 if w=0), zero beyond R, and between them logarithmically interpolate using ℓ∞ radius. Ring counting gives ∑|∇φ|²≤C/ℓ and ∑φ²≤CR²/ℓ² where ℓ=1+log(R/(w+1)); use O(r) edges in a ring, discrete slopes ≤C/(rℓ), and sum the squared log profile by dyadic shells. The inner core obeys the same mass bound since w²ℓ²≤CR². The active plaquettes are exactly the 1–0,1–2,1–3 faces. Using 1−cos x≤x²/2 on the original compact angles bounds the whole action by
```text
(beta theta²/(2 L1)) [sum(Delta f)² sum phi² + sum f² sum|grad phi|²].
```
This is at most the upper bound in (1). All plaquette traces in this explicit witness are positive. The zeros near the cuts are exact; the end projected collars do not distinguish the uniform vacuum and the nontrivial ribbon. The field achieving the bound fills a logarithmic transverse collar, not just the measured lattice-width strip. The configuration is an admissible competitor under periodic time; no boundary action, truncation, absolute trace model, or change in the original period is used.

## 4. Consequence and limits

The bare-action cost of a full continuous projected winding plateau on a narrow ribbon need not diverge when the lattice is refined at fixed physical size and β grows logarithmically. This decisively blocks an *energy-price-only*, center-defect-style proof that such retained configurations are negligible. A small action minimum, even at all-positive signs, is not a conditional occurrence bound (volume/entropy and normalization remain). The gauge-invariant scalar stress is not the winding angle itself. In particular this result gives no nonzero overlap, no measured probability of the ribbon event in the Wilson ensemble, no relative estimate for perimeter-attenuated loops, and no statement about the absolute vacuum or thermal Bohr spectrum. Transverse Maxwell has the same logarithmic variational capacity; logarithmically soft spectra, hidden neutral sectors, coherent normalizations, rare-field influence and gapped systems with small thermal Bohr differences survive. Do not use this comparison to infer masslessness either.

The [finite fixture](verify-wilson-projected-ribbon-capacity-2026-12-20.mjs) checks 135,190 identities/inequalities, sampling 1,170,000 strip-plaquette instances from exact signed quaternion units, and 1,134,848 transverse-profile grid entries, with numerical Fourier sums checking the capacity envelopes. This is not a numerical Wilson sampling claim. Next seek an actual *conditional free-energy or joint source-weighted response* for the retained ordinary projected variables, paying original normalization and the full continuous paths; another deterministic angle penalty cannot exclude the matched logarithmic profile.
