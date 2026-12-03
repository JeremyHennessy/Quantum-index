# Broad joint neutral weight in the actual low Wilson band and an anchored stress source

December 3, 2026. The [five-face neutral cap estimate](2026-12-03-actual-wilson-low-rank-neutral-star-exclusion.md) is upgraded from predetermined products of small intertwiner spaces to **arbitrary joint subspaces** on many stars. It implies that the true low band cannot concentrate on a few joint Gauss-singlet directions even after conditioning on all the marked electric labels. In a fixed nonzero reflected source test the same constraint applies to the complete signed stress-trace cut vector. This is a quantitative structural constraint, not propagation or decay.

## Arbitrary correlated joint test at fixed joint labels

Select m separated cubic stars in the physical midpoint of the genuine Wilson operator A=RR*/Λ. The cut coordinates comprise 6m outward links. At each joint edge-label tuple n⃗, keep an arbitrary (not necessarily factorizable) subspace W_(n⃗) of the tensor product of the central Gauss invariant spaces, with dim W_(n⃗)≤r, while keeping all outer endpoint indices. Put W=0 outside the kinetic budget
```
Σ_(marked edges) n_e(n_e+2)/(β+n_e+1) ≤ K m.
```
The resulting orthogonal projector P_W commutes with all site gauges. In the Haar fiber of these 6m links it commutes with each independent right action and has exact constant reproducing diagonal
```
D = Σ_(allowed tuples) dim W_(n⃗) ∏_(marked edges) (n_e+1).
```
No product decomposition of W is used for this diagonal. Exponential counting with any fixed t>0 gives
```
D ≤ r e^(t K m) [Σ_(n≥0) (n+1) exp(−t n(n+2)/(β+n+1))]^(6m)
  ≤ r C_K^m β^(6m).
```
The one-dimensional sum is O_t(β) by splitting at n≈β and using Gaussian then exponential tails. This permits uneven label distributions across stars; imposing an individual hard thermal shell is unnecessary.

The five relative-face trees give exactly the same conditional volume of the good event E={total scaled price ≤Hm} as in the prior cap argument, namely [C(H/β)^(15/2)]^m. Fiber reproduction now pays ||P_W 1_E||²≤D times that bound. The bad event again uses the union of the five classes of actual disjoint midpoint marks (one face per star per class). Its operator and same-period normalized Schatten prices follow from the true positive marked forms, with no 1/N dilution. Choose H=C_ε log(2+β) and
```
r = floor(β^((3/2−ε)m)),      0<ε<3/2 .
```
The weighted rank slack beats the logarithmic factor and, for sufficiently large β, gives
```
||P_W A^½||,     ||P_W A^½||_(S_(2N))/Z_N^(1/(2N))
                    ≤ C β^(−c_ε m),         Z_N=Tr A^N .
```
Constants are uniform over all the specified joint choices of W, and may depend on the fixed K and ε. The [actual joint high-electric bound](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) on the same 6m links gives complementary projected form and original-period prices C exp(−c_K m) once K is chosen large. The operator comparison uses the true strengthened positive majorant at the same normalization, not independence of the actual Fourier labels.

## Conditional neutral entropy, not electric-label entropy

For a unit vector ψ in the true band Π_u=1_[e^(−u),1](A), form the block-reduced density on the central intertwiners for the specified stars by conditioning on the joint labels n⃗ and tracing all remaining factors (including outer endpoint indices). The fixed-label tensor decomposition of the physical spin-network space justifies this trace; see also [Donnelly](https://arxiv.org/abs/1109.0036) for classical label-conditioned decompositions of gauge-theory entropy. Let w_n be the label weights, ρ_n the normalized central densities for nonzero weights. Choose W_n to be the span of the r largest eigenvectors of ρ_n for every allowed n⃗. The test is now predetermined once ψ is fixed, and the preceding estimate is uniform in it. Since ||P_W Π_u||≤e^(u/2)||P_W A^½||, the total weight of these largest r eigenvalues is ≤C e^u β^(−c_ε m) (adjust c_ε after the square). The disallowed-label weight is ≤C e^u exp(−c_K m). Each remaining normalized eigenvalue is ≤1/r at its label tuple. Consequently
```
Σ_n w_n S(ρ_n) ≥ [1−C e^u (β^(−c_ε m)+e^(−c_K m))] log r
```
whenever the bracket is positive. For bounded physical energies u=aE, this rules out a rank-deficient joint coherent ansatz even after the electric label randomness itself is removed; it is not a bound on any one selected intertwiner coefficient at each rare label. In the pure state, S(ρ_n) is the entanglement of the central factors and the rest after conditioning on labels, not a full spatial entanglement entropy. The normalized Gibbs density A^N/Z_N has an identical top-r and conditional entropy bound with no e^u: apply Schatten Hölder to ||P_W A^(N/2)||₂ via the half-power factor. Its mixed conditional entropy is not in itself a mixed-state entanglement measure.

## Full signed source at an allowed nonzero reflected anchor

Regard the complete reflected native half-kernel B_mid as a vector in the doubled midpoint Hilbert space, divided by its Hilbert–Schmidt norm. On its left cut the density is B_mid B_mid* divided by that squared norm. The numerator of the P_W mass is the exact reflected trace with the original genuine midpoint defect R*P_W R, divided by the original partition before normalizing the anchor. This defect has the square of the half-power normalized Schatten cost. The disallowed label sector similarly costs C e^(−c_K m). Choose the supported [separated four-source allocation](2026-12-03-actual-complete-cut-source-weighted-rare-midpoint.md) for this fixed reflected anchor: the original complete signed windows take S_4 and retain their paid pads; the marked position takes an original whole step, with the other factors using the remainder of the original period. Hölder bounds each marked mass before anchor normalization by q_F² times its stated cost. Dividing by the **actual nonzero fixed reflected norm** ||B_mid||²/Z preserves these estimates in the ordered tail at such a qualifying anchor. This yields the same conditional top-r and entropy constraint for the entire signed source vector, with constants depending on that anchor. It does not give uniform relative control when the reflected norm can shrink at large displacements; no lower on that norm at arbitrarily large separation is used.

The estimate locates genuine low-band and anchored source weight in broad correlated neutral subspaces, not just in many labels with a simple intertwiner at each. It excludes a class of low-dimensional state approximations, without assigning physical energies to representation labels, inferring a spectral gap, or solving the missing trace moment. The cap/geometric and entropy ingredients are established; no priority claim. Internal independent review verified the arbitrary joint projector, kinetic counting, positive marked norm and conditional entropy scope.
