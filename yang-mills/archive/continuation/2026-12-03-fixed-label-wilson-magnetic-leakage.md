# Genuine full magnetic mixing of scalar fixed-label Wilson survivors

December 3, 2026. The [symmetry-isotypic survivor construction](manuscript-partial-color/SYMMETRY-ISOTYPE-SURVIVORS-2026-12-03.md) does not describe a frozen physical subspace. In the actual compact Wilson spatial exponential, a uniform even-label survivor acquires a quantitatively large component in an orthogonal edge-sign sector. A weaker, explicitly kinetic-weighted lower bound survives the next half-step. Neither is a bound on a low eigenvalue of the original vacuum-normalized transfer.

## A uniform single-face action on each fixed-label vector

Use a cubic spatial torus of even side L≥4, V=L³, E=3V oriented edge coordinates, probability Haar, and the actual gauge-invariant Hilbert space. Let ψ be any unit vector in the sector with every edge labeled by the same even SU(2) highest weight n. It may in particular be one of the center-trivial, zero-momentum cubic scalar states found in the preceding companion. Put (F_p=mathrm{Re},U_p) for a spatial face and F=Σ_p F_p. With all other edges frozen, F_p is a linear real coordinate (x·u) of one incident quaternion (x∈S³), where |u|=1. The section of ψ on that link lies in the degree-n spherical harmonics of S³, which coincide with the SU(2) degree-n matrix-coefficient block. SO(4) rotates the tested coordinate to a fixed axis while preserving that degree.

For clarity, decompose the degree-n spherical harmonics according to the SO(3) fixing this axis. The degree-ℓ spherical harmonics in the other directions multiply the separated coordinate polynomial ((1-t²)^{ℓ/2} C_{n-ℓ}^{ℓ+1}(t)), ℓ=0,…,n. This follows by separation of the sphere Laplacian, or restricting homogeneous harmonic polynomials and extracting their angular coefficients. The [Gegenbauer recurrence](https://dlmf.nist.gov/18.9) with its [orthogonality norms](https://dlmf.nist.gov/18.3) gives the squared **upward** coefficient for multiplication by the axial coordinate t:
```
(n−ℓ+1)(n+ℓ+2) / [4(n+1)(n+2)] ≥ 1/[2(n+2)].
```
The downward component is orthogonal and only adds norm. The minimal coefficient occurs at ℓ=n, where no downward term remains. Summing over the orthogonal angular components and integrating the remaining links gives
```
||F_p ψ||² ≥ 1/[2(n+2)].
```
Each even-label ψ is invariant under the center flip of each individual edge. F_p ψ has odd character on its four boundary edges and even on the others. On the stated lattice distinct spatial faces have distinct masks. Thus these images are mutually orthogonal, giving the exact norm decomposition
```
||F ψ||² = Σ_p ||F_p ψ||² ≥ 3V/[2(n+2)].
```
This is not merely a nonzero matrix entry for a special magnetic generator channel.

## Full magnetic exponential and an exponentially balanced sign split

Use the periodic checkerboard link sign (C_i(x)=(-1)^{Σ_{j<i}x_j}). Its curl changes the sign of every spatial elementary plaquette, and the induced unitary C fixes all even-label states. It commutes with the kinetic convolution and Gauss projection, but is **not** a conserved center-flux symmetry of the original full transfer at fixed magnetic coupling. Write M_g=e^(gF), omitting the common Wilson half-action constant. The original spatial half weight corresponds to g=β/2, with the scalar (e^{-gcdot 3V}) restored if using absolute unnormalized norms. If P_-=(1−C)/2, then
```
P_- M_g ψ = sinh(gF) ψ,
||P_- M_g ψ||² / ||M_g ψ||² = [1−||M_g ψ||^(−2)]/2 .
```
The identity follows from the evenness of |ψ|², equality of the norm of e^(−gF)ψ and e^(gF)ψ, and (cosh^2-sinh^2=1). In particular the fraction is at least g²||Fψ||²/(1+2g²||Fψ||²) because |sinh(gF)|≥g|F| for g≥0.

There is an exponential strengthening at full local strength. Choose the V/2 edge-disjoint checkerboard xy faces in the z planes. Average uniformly over independent signs on all spatial edges: this does not change |ψ|². The chosen face-sign characters are independent Rademachers. Each distinct unchosen face has a four-edge mask outside the span of the chosen disjoint four-edge masks, so has conditional mean zero given the chosen signs. Jensen's inequality for the exponential, conditional on the chosen signs, therefore implies the pointwise lower
```
E_sign exp(2g F(sign·U)) ≥ ∏_(p chosen) cosh(2g F_p(U)).
```
On (0≤u≤1), log cosh(2g sqrt(u)) is concave in u (differentiate using the monotone ratio tanh(t)/t) and is zero at zero. Its lower chord is (ulogcosh(2g)). Jensen against the probability |ψ|² times Haar, followed by the exact one-face lower bound, gives
```
||M_g ψ||² ≥ exp[ V log cosh(2g)/(4(n+2)) ].
```
Thus the fraction in P_- is between one half minus (rac12exp[-Vlogcosh(2g)/(4(n+2))]) and one half. These are actual vector probabilities for the full magnetic exponential by itself and are unaffected by its common scalar factor. For the cubic scalar survivors, Fψ and sinh(gF)ψ remain cubic scalar and zero momentum because F is invariant under those spatial symmetries; no commutation of the checkerboard flip with every symmetry is needed for that assertion.

## The actual kinetic half-step, and the remaining gap in the argument

Normalize the product kinetic convolution K by its trivial eigenvalue, and let r_j=I_(j+1)(β)/I_1(β). Its eigenvalue on the all-n sector is κ_n=r_n^E. Each component of F_pψ has unchanged labels away from the face and degree n±1 on each of its four edges, by the ordinary SU(2) fundamental product. Degree n−1 is absent at n=0. Monotonicity of r_j gives a lower bound (kappa_n(r_{n+1}/r_n)^4) on the kinetic eigenvalues supporting Fψ. On this finite spectral support use the test vector K^(−1/2)Fψ. By the sign commutation of K and C and Cauchy–Schwarz,
```
||P_- K^(1/2) M_g ψ||²
 ≥ κ_n (r_(n+1)/r_n)^4 g² ||Fψ||² .
```
Here the used pairing is (langle Fψ,sinh(gF)ψangle≥g||Fψ||²), an exact pointwise inequality for real F. The Gauss projection is identity on these gauge-invariant vectors. This bound applies to the genuine kinetic weighted half-step after the stated common scalars have been removed, not to a ratio with its actual norm or with the physical vacuum eigenvalue. No bound for returning the odd amplitude through the second magnetic half, or for the surviving physical transfer spectrum, has been deduced.

The checkerboard inversion was already used in this branch for [magnetic sign symmetry](2026-11-29-even-coupling-plaquette-concentration.md); it is not a new symmetry. Here it yields an explicit nonperturbative escape estimate within the same spatial scalar symmetry, not a hypothesis of infinitesimal g. It rules out making the algebraic survivor sector invariant under the magnetic factor simply because it is neutral, and leaves actual long-range mixing, low physical energies, stress-trace overlap and originality open. Independent internal review checked the harmonic coefficients, mutually orthogonal masks, full-exponential parity fractions, and kinetic weighting. [19,807 finite checks](verify-fixed-label-wilson-magnetic-leakage.mjs) exercise the algebraic mask and coefficient inputs; they do not compute physical energies.
