# Restoring magnetic seams: a compact bound and a sharp Gaussian low-mode response

December 3, 2026. This quantifies two distinct facts. For the actual compact seam-deleted reference, a small global restoration preserves the normalized heat bound by minmax. In the Gaussian transverse comparator, the long-wave spectrum itself changes with the seam strength, even when the seam density vanishes. The Gaussian crossover is **not** an estimate at full compact coupling.

## What is rigorously stable for the compact reference

Use the [growing compact block regulator](2026-12-03-wilson-vanishing-density-magnetic-seams.md), with physical page a, temporal and internal spatial coupling β, and omitted spatial faces Γ. Restore them with β_s=sβ (0≤s≤1). No temporal link or Gauss projection changes. On the same physical Hilbert space the positive sandwich operators K^(1/2) M² K^(1/2) for the two actions differ by inserting a diagonal multiplier between e^(−D) and 1, where D=2βs |Γ|. Minmax therefore bounds every eigenvalue ratio before vacuum normalization by [e^(−D),1], and every individual vacuum-normalized ratio between e^(−D) and e^D times its old ratio. The top remains a simple unit term. In particular
```
Z_s(N)−1 ≤ e^(ND) (Z_0(N)−1).
```
Consequently the compact heat collapse and diverging lower excitation bound persist when D≤c/(1+β) with a sufficiently small absolute c (chosen using the proved reference exponents). This pays a strength of order 1/[β(1+β)|Γ|], or order b/[V β(1+β)] for a regular b-block partition. This is a sufficient estimate only. Failure of this comparison outside its range is not verified physical instability of the compact spectrum.

## Actual Bloch band in a Gaussian comparator

Use the transverse quadratic Wilson transfer with nonzero spatial Fourier modes (delete the harmonic zero modes), uniform temporal quadratic form and spatial face-strength weights. On slab seams normal to the x direction every b links, put weight s∈(0,1] on crossing xy and xz plaquettes, and weight one on all others. On the transverse subspace A_y=u(x), constant along y,z, the spatial curl form is exactly the scalar weighted chain. Let b divide L, θ=2πj/(L/b) be the cell Bloch phase, and let A(θ,s) be its positive b-site stiffness matrix. Its form is
```
Q(u)=Σ_(x=0)^(b−1) w_x |u_(x+1)−u_x|²,    u_b=e^(iθ)u_0,
R=Σ_x 1/w_x=b−1+1/s.
```
All constants below are independent of b and s. For 0<|θ|≤1/2, the lowest eigenvalue λ satisfies
```
|e^(iθ)−1|²/(bR) ≤ λ ≤ |e^(iθ)−1|²/[bR cos²(θ/2)].
```
For the lower inequality, from **every** site x telescope across its next b edges and apply weighted Cauchy–Schwarz: |e^(iθ)−1|² |u_x|²≤RQ. Sum over x. For the upper inequality interpolate the endpoints 1,e^(iθ) linearly in cumulative edge resistance. The values stay on the complex chord, so their moduli are at least cos(θ/2), and their exact Dirichlet energy is |e^(iθ)−1|²/R. For vectors vanishing at any one point the same telescoping estimate gives ||u||²≤b RQ; thus the second eigenvalue is ≥1/(bR) by minmax. The lowest eigenvalue is simple in the stated phase interval and varies differentiably with s.

In the actual normalized low eigenvector (||u||²=b), start the cell at a point of maximum |u_x|≥1. Interpolate harmonically between this value and its Bloch translate. The energy of that reference is Q_ref=|e^(iθ)−1|² |u_x|²/R, and the difference vanishes at its endpoints. Therefore gradient energies are orthogonal and Q−Q_ref≤tan²(θ/2)Q_ref. The single weak edge receives exactly (1/s)/R of the reference energy. Comparing the two weighted gradient vectors after normalization proves
```
∂_(log s) log λ(θ,s)
 = (actual seam energy)/Q
 = 1/[1+(b−1)s] + O(|θ|).
```
The first equality is Feynman–Hellmann for the simple Bloch eigenvalue; the second has a uniform error even as s tends to zero. This is a response of an actual mode in the comparator, not an inference from the unweighted density of cut faces.

For long waves θ→0 the dispersion is governed by d_eff=b/(b−1+1/s). The Gaussian transverse transfer has oscillator energy E=2 asinh(√λ/2)/a. Three independent color copies admit a residual scalar with two oscillator quanta and energy 2E (for example the contracted pair of opposite momenta). For a fixed spatial side ℓ=La and physical mode j, the sound-speed factor is √d_eff. In the large-b regime the crossover occurs at bs≈1: if bs→0 the energy of this positive-momentum neutral mode tends to zero even at fixed ℓ; if bs→∞ the slab polarization recovers the homogeneous Gaussian speed. A finite nonzero bs tends to a strictly smaller speed. Even with s fixed at one, the Gaussian model remains massless in infinite volume. The harmonic-resistance rule is classical in 1D, consistent with [low-frequency layered-media homogenization](https://pmc.ncbi.nlm.nih.gov/articles/PMC7776982/); the proof here gives the uniform discrete estimates for this specific transfer comparison.

For seams in all three directions from an exact b-block partition, the same transverse A_y(x) is an admissible Rayleigh test, but need not be invariant. Its averaged x-bond coefficient is s at x crossings and 1−(1−s)/b in the interior, since one in b of the y links also crosses a seam. The same interpolant gives an upper bound on transverse low eigenvalues there; no lower bound or exact dispersion for the complete block geometry is asserted.

## Consequence and scope

A vanishing face count does not guarantee negligible spectral influence: in the low-weight sector the actual Gaussian mode can put nearly all of its magnetic energy on weak seams. The compact global bound works at a much smaller strength and does not identify its true crossover. Neither the optimal compact stability range nor the full restored isotropic spectrum or native stress source is controlled. In particular the Gaussian bs→0 behavior is not a counterexample to a quantum Yang–Mills mass gap, and no finite-box Gaussian approximation is extrapolated through the logarithmic coupling clock. Independent internal review checked the Bloch inequalities, eigenvector response, degenerate boundaries, neutrality, and scope. [300 finite fixtures](verify-wilson-seam-bloch-response.mjs) exercise the spectral and derivative formulas; they do not replace the proof.
