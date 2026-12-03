# Shared-face Wilson gluing changes the neutral transfer and transmits magnetic weight

December 3, 2026. The true compact isotropic Wilson transfer of a fixed open 2×1×1 box (two cubes sharing one face) has a weak-coupling first gauge-invariant eigenvalue ratio ((5−sqrt(21))/2)², with a three-dimensional limiting cluster. This is **closer to the vacuum** than for one isolated cube, despite using the same local action. Two compatible magnetic probes in different cubes have a nonzero common low-band coefficient 9/224. Their difference misses that band. This tests a concrete magnetic interaction and the role of the exterior; it is not a physical-scale bound.

## Actual compact-to-Gaussian convergence on every fixed open rectangular box

Use the [one-cube proof](2026-12-03-actual-open-cube-weak-coupling-gaussian-transfer.md) on any fixed rectangular cubical complex with n_i edges per axis, open/free boundary, all n_i finite. Two needed facts extend exactly. First the filled complex is contractible; if all elementary Wilson face plaquettes are identity then holonomy is trivial on every edge cycle (the elementary face relations present the trivial fundamental group), hence tree gauge has exactly one flat point. Second, the real cocycle kernel of the face-by-edge differential equals the rooted-gradient image by vanishing H¹. Hence after tree gauge the magnetic quadratic form is positive definite. Compactness as in the cube proof supplies a domain-dependent quadratic confinement on the whole cotree chart. The temporal rooted tree integral uniformly supplies the necessary inverse power of beta and Gaussian domination in gauge logs. The cotree log isometries and dominated kernel convergence therefore give Hilbert–Schmidt convergence of the actual original rescaled transfer at each **fixed** box to the same positive Mehler form, on its residual SO(3) invariants. No domain-uniform density domination is asserted, nor is any flattened Gaussian action substituted at finite beta.

## Exact transverse box spectrum and the two-cube ratio

For an open path with n_i edges, the derivative maps n_i+1 vertex values to n_i edge differences. The vertex Laplacian has one constant mode with λ_i(0)=0 and positive eigenvalues
```
λ_i(k)=2−2cos(pi k/(n_i+1)),  1<=k<=n_i .
```
For example cosine evaluations at vertex half-steps are the eigenvectors. Each positive vertex mode maps under the derivative divided by sqrt(λ_i) to its normalized edge singular vector. Tensor the three one-direction complexes. At a mode tuple with r active positive directions, a 1-cochain has one slot per active direction. Its gradient is the vector with entries sqrt(λ_i) there. The exterior derivative is wedge product by that vector: the norm-square on the perpendicular complement is ζ=Σ_i λ_i, since |v∧w|²=|v|²|w|²−|v·w|². Thus each tuple contributes r−1 transverse 1-mode copies at ζ when r≥2 and none otherwise. This also supplies the corresponding unit face-mode coordinates via the curl divided by sqrt(ζ). It agrees with the ordinary Gaussian weak-coupling transfer mechanism; compare [Kianfar–Fatollahi, Eqs. (62), (69)–(72)](https://arxiv.org/pdf/2206.06297#page=20) for the actual U(1) transfer approximant, not a proof of the compact non-Abelian operator convergence.

For (n_x,n_y,n_z)=(2,1,1), the nonzero axis eigenvalues are (1,3),(2),(2); the actual transverse spectrum of the limit, counting the spatial modes but not the colors, is
```
3,3,4,5,5,5,5,7,7.
```
Its least eigenvalue 3 has two spatial modes, xy with constant z and xz with constant y. A single excitation carries the vector color representation. The first residual SO(3) invariants are all scalar bilinears of the two least spatial mode vectors, of dimension three. At ζ=3 the one-step Mehler parameter is r=(5−sqrt(21))/2, so the first nonvacuum physical ratio is r²; convergence of the entire isolated cluster follows from the fixed-box norm convergence. The two cubes are not two independent singlet oscillators. The comparison concerns the *full magnetic and kinetic transfer*, not the generator sign or a magnetic Hessian treated as an energy.

## Shared low-band magnetic source and cancellation of the contrast

Use the squared-norm convergence of the centered actual F_p=beta h(U_p) applied to the true vacuum, proved as in the cube: the scaled transfer has a uniform Gaussian kernel envelope for this fixed box, and F_p is bounded by a quadratic polynomial in scaled positions. For the xy least mode, the first x-edge singular vector is constant (1,1)/sqrt(2) and the missing z-direction vertex mode is also constant with entries 1/sqrt(2); the y edge has unit amplitude. Thus each of the four xy faces has magnitude 1/2 in the normalized lowest curl face mode, with a possible orientation sign. The analogous statement holds for xz. Any yz face, including the shared face and both end caps, has no component in this lowest face space. The *whitened row* in F_p carries a further sqrt(ζ), so its low row square norm is 3/4, not 1/4.

For xy faces in either cube, the vacuum-centered first-cluster projection is the same scalar one-half centered square of the linear low color coordinates (orientation sign squares away). An xz source reaches the orthogonal second such scalar. The cross-bilinear of the two spatial modes is not reached by any **individual face-price** in this cluster. The Mehler ground variance is 1/sqrt(21), so each such nonzero projected vector has norm-square
```
(3/2) · (3/(4 sqrt(21)))² = 9/224.
```
In particular two parallel xy faces at the same z level in different cubes share exactly this leading positive spectral coefficient. A difference of their prices has zero overlap with that entire lowest cluster in the limit. This cancellation is not a statement about distinct operators at finite beta, the complete signed physical scalar, or the higher spectral terms.

More explicitly, for any two face rows l_p,l_q in the whitened eigenbasis and integer t≥0 the limiting **stationary** connected correlation of the centered plaquette-price probes is
```
(3/2) [ Σ_i l_(p,i) l_(q,i) r_i^t/(2 sqrt((1+ζ_i/2)^2−1)) ]² .
```
This follows from the Gaussian ground-state conjugated Mehler transition (independent stationary coordinates with time correlation r_i^t) and Wick's identity. It can also be checked by the Hermite degree-two decomposition, requiring no sign interpretation of the original magnetic channels. It is a true fixed-t limit of the original centered vacuum pairing by norm and source convergence, and its lowest-band coefficient is as above. No uniform beta,t interchange or identification with a pinned finite-period trace is made.

## Scaling control and research decision

For an n×n×n open cube the product calculation instead gives ζ_min=2[2−2cos(pi/(n+1))]; the **Gaussian** first singlet logarithmic gap is 4 asinh(sqrt(ζ_min)/2), of order 1/n. This follows after taking beta to infinity at each fixed n. It neither excludes nor proves a non-Abelian physical mass at logarithmic running; no uniform Gaussian approximation when n is of order 1/a has been proved or assumed. It specifically falsifies treating the isolated microscopic cube's oscillator gap as a uniform gluing contraction: gluing already changes the accessible lowest neutral sector at two cubes, and the Gaussian analogue closes in larger geometry. The next central estimate must pay for actual interacting exterior transfer or a non-Gaussian coherent contribution, not erase it by taking local contrasts.

Independent internal review checked the transverse multiplicity, curl-row normalization, positive inter-cube source weight and lowest-band contrast cancellation. [Reproducible geometry and product-spectrum checks](verify-open-two-cube-neutral-gluing.mjs) supplement the exact argument. Originality is unconfirmed.
