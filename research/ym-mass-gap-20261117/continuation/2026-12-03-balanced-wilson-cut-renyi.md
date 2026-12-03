# Balanced periodic cuts minimize the integer information certificates

December 3, 2026. For the **actual unmodified compact Wilson transfer**, the best compatible position of two cuts is determined for the integer Rényi upper certificates of the normalized heat trace. The underlying Shannon mutual information need not follow from the proof. Exact compact SU(2) in two dimensions and the transverse Maxwell comparator calibrate how tight the certificate can be and how one close cut can spoil it.

## Operator order on the original Wilson cylinder

Use the [two-slice heat bound](2026-12-03-wilson-cut-information-heat-bound.md) at a fixed lattice. Let A=T/Λ, Z_N=Tr A^N, and use integer arcs m,N−m, both positive. The actual joint density and its marginal are
```
J_m(x,y)=A^m(x,y) A^(N−m)(x,y)/Z_N,
μ(x)=A^N(x,x)/Z_N .
```
The marginal is independent of the chosen split. Regard J_m now as a real positive-semidefinite integral **operator** kernel, not just as a pointwise positive density. For a real eigenbasis ψ_i of A its Schur product expansion consists of rank-one kernels (|ψ_iψ_j⟩⟨ψ_iψ_j|). Group ((i,j)) and ((j,i)); the common pair coefficient is
```
2(λ_i λ_j)^(N/2) cosh[(m−N/2) log(λ_i/λ_j)]/Z_N   (i≠j).
```
The diagonal coefficients do not depend on m, and zero eigenvalues give zero terms for both positive arcs. Mercer convergence of these continuous positive kernels, or finite spectral partial sums and their limits, gives the genuine operator ordering
```
|m−N/2| ≤ |n−N/2|   ⇒   0≤J_m≤J_n   in PSD order.
```
This is not a pointwise ordering of the joint probabilities; their marginals are the same.

Write (M_m(x,y)=J_m(x,y)/sqrt{mu(x)mu(y)}). The compact fixed-regulator marginal is strictly positive, so this bounded conjugation preserves the order. (M_m) is the reversible single-cut conditional operator in symmetric coordinates, with unit top. The Pearson/Rényi-2 certificate is exactly
```
D₂(J_m || μ⊗μ)=log Tr M_m²,
log Z_N ≤ I(X;Y) ≤ D₂(J_m || μ⊗μ).
```
PSD eigenvalue monotonicity gives the smallest certificate at the most balanced compatible split. It can be computed with the **unnormalized** kernels as well:
```
Tr M_m²=∫ [T^m(x,y) T^(N−m)(x,y)]²/[T^N(x,x) T^N(y,y)] dx dy .
```
Both Perron and partition factors cancel.

For every integer q≥2 the same optimum holds for (D_q): increasing J in PSD order increases its entrywise integer powers, by writing the difference of its qth powers as a sum of Schur products with the PSD difference. Pair the resulting kernel with (w=mu^{1-q}) to obtain order on (int J_m^q/(muotimesmu)^{q-1}). This does not establish a monotonicity theorem for Shannon I, noninteger q, or arbitrary coarse-graining. A numerical or analytic upper on the balanced original-period ratio is still required at physical scales.

## Exact compact SU(2) comparison in two spacetime dimensions

On a spatial circle of L links there are no spatial plaquette half-weights. Gauss projection reduces to class functions of the circle holonomy; the transfer eigenvalue on the normalized character χ_j is (r_j(β)^L), where (r_j=I_{j+1}(β)/I_1(β)). This is the ordinary compact Wilson action (not a replacement by the heat-kernel weight); the classical continuum class expansion is consistent with [Witten's exact 2D theory](https://doi.org/10.1007/BF02100009).

Let L a→ℓ>0, m a→τ>0, and β=κ/a². The [fixed-order Bessel asymptotics](https://dlmf.nist.gov/10.40) give (log r_j=-j(j+2)/(2β)+O_j(β^{-2})) for each fixed j. The inequality (r_j≤r_1^j) from Turán and (r_1≤exp[-c/(β+1)]) dominate the character arc kernel by an exponentially summable j-series with polynomial factor ((j+1)^2) on every fixed positive physical arc. Thus the kernels, marginals and normalized joint densities converge uniformly to the class heat kernels and their period distributions. The bounded-density entropy integrals converge since (xlog x) is continuous including at zero.

Write (s=ell	au/(2κ)), (K_s(x,y)=Σ_{j≥0}e^{-s j(j+2)}χ_j(x)χ_j(y)). At angle θ∈(0,π) the Haar class measure is (2sin²θ,dθ/π) and χ_j(θ)=sin((j+1)θ)/sinθ. Its unitary change to Lebesgue measure turns K_s into (e^s k_s^D), the Dirichlet interval heat kernel on (0,π) times e^s. For equal arcs t, the angle joint density is ((k_t^D)^2/operatorname{Tr}k_{2t}^D), as the Haar Jacobians and scalar factors cancel.

- **Small equal arc t.** In the coordinates ((θ,v)), (v=(φ-θ)/sqrt t), the joint density tends pointwise in the interior to the product of uniform θ on (0,π) and a standard real Gaussian in v. The free heat kernel dominates the killed kernel, giving a uniform (C e^{-v²/2}) envelope and hence dominated entropy convergence (use a square-root bound on (|plog p|) where p is small). The θ-marginal converges with bounded density. The interval sine trace satisfies (operatorname{Tr}k_{2t}^Dsim pi/sqrt{8π t}) by the Gaussian sum. Consequently
```
I = log π − (1/2) log(2π e t) + o(1),
log Z_(2t) = log π − (1/2) log(8π t) + o(1),
I − log Z_(2t) → log 2 − 1/2 .
```
- **Large equal arc t.** The first excited class character has factor (r=e^{-3t}). Relative to product Haar the joint density is (1+2rχ_1(x)χ_1(y)+O(r²)) and each marginal is (1+O(r²)). Expanding the relative entropy gives (I=2r²+o(r²)), whereas (log Z_{2t}=r²+o(r²)). More generally for arcs s,t both large, the leading information is ((e^{-3s}+e^{-3t})²/2), against leading log trace (e^{-3(s+t)}). For fixed imbalance the ratio tends to (1+cosh(3(s-t))).
- **One nearby cut.** Keep s>0 fixed and let t→∞. Then (Z_{s+t}→1) but the joint density tends to (K_s(x,y)) relative to product Haar, with Haar marginals. Its information (D(K_s||1)) is strictly positive since its first nontrivial character coefficient is nonzero. The certificate can retain a real local dependence after the true heat trace has already purified.

The 2D comparison concerns global holonomy on a circle and does not represent four-dimensional local neutral dynamics.

## Transverse Maxwell calibration and boundary of inference

For an independent real nonzero transverse Gaussian mode (omit harmonic zero modes), let r,s be its two Mehler arc contractions. Multiplying the positive kernels gives a Gaussian pair with correlation (ho=(r+s)/(1+rs)), hence
```
I_mode = log(1+rs) − (1/2)log(1−r²) − (1/2)log(1−s²),
D₂,mode = −log(1−ρ²) = 2 I_mode.
```
The last equality follows by the Gaussian determinant integral of the squared likelihood ratio. For fixed total period, rs is fixed, and equal arcs exactly minimize I for each mode, since they minimize r²+s². Equal arcs give (I_	ext{mode}=log[(1+rs)/(1-rs)]), between (log Z_	ext{mode}) and (2log Z_	ext{mode}). These inequalities sum over the genuine real nonzero transverse modes. The [fixed-aspect Maxwell heat trace](2026-12-03-transverse-maxwell-gibbs-tail-and-parity-control.md) therefore has bounded balanced cut information and bounded Pearson certificate despite masslessness in the large-volume limit. It cannot supply compact Wilson's interacting neutral-decay estimate.

The operational improvement is to use the **balanced** original compact Wilson cuts and their integer likelihood moments when testing the heat bound. Measuring two nearby slices is not a reliable substitute. No actual physical-scale 4D decay, low-absolute-energy stress estimate, or missing inverse moment follows. Internal reviews checked the kernel ordering, compact continuum reduction and both comparisons; [816 finite integer-Rényi checks](verify-balanced-cut-renyi.mjs) and [18 finite 2D quadrature checks](verify-compact-2d-cut-information.mjs) are corroborations, not a lattice-limit proof.
