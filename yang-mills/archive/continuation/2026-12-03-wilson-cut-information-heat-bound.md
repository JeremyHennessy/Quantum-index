# An actual Wilson heat-trace upper from two-slice information

December 3, 2026. This gives a source-free sufficient criterion for the high-common-energy bound of the original uninterrupted compact Wilson model. It needs neither a computed vacuum wavefunction nor a volume-extensive comparison of absolute partition functions. The criterion uses actual two-slice conditional dependence and does not establish that it is small. It is an upper bound, not another definition of the stress moment.

## Relative heat from the actual periodic cuts

Use the original Gauss-projected normalized transfer A=T/Λ on the transverse link space, with its nonnegative symmetric position kernel, positive-semidefinite operator and norm one. On the full Haar coordinate space it is zero on the orthogonal gauge complement. Let m,n be two positive blank-length arcs and N=m+n. Two complete slices in the **original** Wilson period at these locations have joint density and common marginal
```
J(x,y)= A^m(x,y) A^n(x,y) / Z_N,
Z_N=Tr A^N,      μ(x)=∫ J(x,y) dy.
```
These are ordinary bare Wilson distributions on the chosen cuts, not vacuum-selected posteriors. Write I=D(J||μ⊗μ) and H=∫sqrt(J(x,y) μ(x) μ(y)) for their Shannon mutual information and Hellinger affinity. Then
```
log Z_N ≤ −2 log H ≤ I.
```
For the first inequality use the pointwise arithmetic-geometric mean of the two positive gap kernels:
```
sqrt(Z_N) H
 ≤ ⟨sqrt(μ), (A^m+A^n)/2 sqrt(μ)⟩ ≤ 1.
```
For the second use Jensen under J on the square root of the product-to-joint likelihood ratio. In the equal-arc case H is the product-vector trial overlap against the actual square-root joint kernel, divided by its Hilbert–Schmidt scale; the inequality also works for unequal arcs without assuming the entrywise geometric mean is a PSD operator. Galerkin normalization is unnecessary. The bound is sharp in a finite positive-transfer limiting comparator with equal-weight independent diagonal sectors: regularize the identity matrix by a small positive rank-one term to obtain a simple top before taking the limit. This sharpness statement is not a Wilson model claim.

For comparison, PSD kernel Cauchy–Schwarz also gives
```
I ≤ 2 log R − log Z_N ≤ log(Z_m Z_n/Z_N),
R=∫ sqrt(A^m(x,x) A^n(x,x)) dx.
```
Indeed J≤(R²/Z_N) ν⊗ν, where ν has density sqrt(A^m(x,x)A^n(x,x))/R, and D(J||ν⊗ν)=I+2D(μ||ν). All Wilson kernels at finite lattice have these positive finite diagonal traces. The upper direction needed for the Gibbs tail is the first display, using the actual J, not the last inequality fed back into itself.

## A link-by-link test, with no ground-state input

One can keep bare links throughout. For a sharper geometric account, tree-fix each of the two observed slices, leaving its cotree coordinates and one residual global conjugation. The change of variables for product Haar is measure preserving: site gauges are formed from tree links, and the remaining spatial and incident temporal links are translated on their respective Haar factors. Gauge invariance of each cut variable separately means the two tree-variable lists are independent Haar factors of J, and of its marginals, contributing zero mutual information. The residual conjugation can be left in place. No global periodic cycle is fixed.

Order the L_cut remaining variables on slice Y. Each is one SU(2) link in this rooted parametrization. Conditional on all other links the actual Wilson single-link density is proportional to exp(β Re(U S)), with staple norm bounded by six. The familiar [SU(2) single-link heat-bath law](https://doi.org/10.1016/0370-2693%2885%2991632-6) and the S³ radial normalizer give an upper bound M=C(1+β)^(3/2) relative to probability Haar. Fixing tree links by the rooted parametrization does not make a variable a nonlinear function of itself: the gauge translations are computed only from other tree links. Hence this same one-coordinate upper bound passes to both relevant coarser conditionals (by mixing, not by independence).

Let p_i be the law of Y_i conditional on the opposite slice X and the preceding Y_<i, and q_i conditional on Y_<i only. Define δ_i=TV(p_i,q_i) and let expectation below use the true joint prefixes, not an arbitrary boundary sup. Set S=Σ_i E δ_i. There are two upper tests:
```
Z_N ≤ (1−S)^(-2)      if S<1,

log Z_N ≤ Σ_i E [δ_i log(M/δ_i)+h₂(δ_i)]
        ≤ L_cut [δ̄ log(M/δ̄)+h₂(δ̄)],
δ̄=S/L_cut.
```
For the first, use hybrid laws on (X,Y): use the true conditionals up to i and the q-conditionals for all subsequent coordinates. Consecutive hybrids differ in TV by at most E δ_i since their common true prefix is unchanged and their common future can be integrated. Thus TV(J,μ⊗μ)≤S and H≥1−S. This has no logarithmic loss, works on true-average changes and requires no simultaneous uniform pointwise control.

For the second, two densities bounded by M at TV distance δ share a mass 1−δ. Split into this common density and the two residual densities. The latter are bounded by M/δ and their Haar entropies lie between −log(M/δ) and zero. The entropy gained in either mixture above its weighted constituent entropies is between zero and the binary entropy h₂(δ). Therefore the absolute entropy difference is at most δ log(M/δ)+h₂(δ); use limits at δ=0,1. The entropy chain rule and concavity give the display. This also permits the basic I≤L_cut log M, which by itself is extensive and is **not** useful at a physical fixed volume. Coarsening X or Y or observing only a few correlation moments gives lower information, not an upper certificate.

## Consequence for the full signed-source problem

At the same transverse lattice and coupling take a truly shorter period N'<N and apply either upper test to the actual two-slice distribution in that shorter period. If I_short is bounded there, or S_short≤q<1 uniformly on the ordered pages, then the original source-free Gibbs tail satisfies
```
π_N(E≥M₀) ≤ e^(−a(N−N')M₀) Z_(N')/Z_N
           ≤ e^(−a(N−N')M₀ + I_short),
```
with exp(I_short) replaceable by the log-free bound from S_short. Combined with the [actual higher reflected signed-source budgets](2026-12-03-native-higher-schatten-arcs.md), this would control the high common-energy contamination without a model for stress-source amplitudes. It does not require the stress signal to identify absolute energies.

The needed actual quantitative conditional dependence remains unpaid: there are O(a^−3) cotree variables at fixed spatial volume, so an average local estimate that merely tends to zero is insufficient. In particular microscopic high-pass covariance bounds leave the correlated exterior and collective neutral variables in these true histories. The low-absolute-energy source weight, inverse stress moment and mass gap are not proved. Independent internal review checked gauge bookkeeping, positivity, trace comparison, and actual-prefix entropy continuity; [1,080 finite checks](verify-wilson-cut-information-heat-bound.mjs) exercise the thermal and entropy inequalities, not continuum physics.
