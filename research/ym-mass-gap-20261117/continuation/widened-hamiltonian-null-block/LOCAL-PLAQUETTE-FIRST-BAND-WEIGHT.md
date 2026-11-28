# A local plaquette sees the first thermodynamic band

This fixed-spacing SU(2) Wilson-Hamiltonian note uses the same d = 2 or 3 untruncated, outgoing-cell approximants and Casimir convention as [the preceding exclusion](LOCAL-THERMODYNAMIC-GAUGE-SPECTRAL-EXCLUSIONS.md), with magnetic potential `−t Σ_p Tr(U_p)/2`. It uses [Yarotsky's Theorems 2–3](https://arxiv.org/pdf/math-ph/0411042#page=4) for the local state and spectral limits, and does not assume a tensor factorization of the physical Hilbert space. Strong **bare** coupling here means small |t|. No literature priority, isolated mass shell, or continuum result is claimed.

Let A = Tr(U_p) be a fixed elementary fundamental plaquette character, and let μ be the spectral measure of its centered vector in the limiting physical GNS space. In the exclusion window let η be the previous relative radius, set H_hi = 18(1−η), and put v = 2(d−1)|t|, D = v/(3−v). If v < 3 and H_hi > 12, then

```text
μ(total) ≥ 1 − 8D − 64D²,
μ([H_hi,∞)) ≤ 768D²/(H_hi−12)²,
μ([12(1−η),12(1+η)]) ≥ 1 − 8D − 64D² − 768D²/(H_hi−12)².
```

For example, additionally take v ≤ 1/100 and η ≤ 1/25, *inside* the theorem's smallness window. Then D ≤ 1/299 and H_hi−12 ≥ 132/25. The first-band weight exceeds 0.9722 (unnormalized); it accounts for more than 99.96% of the centered probe's spectral measure. This gives a positive two-sided enclosure of the bottom of the physical excitation spectrum, not sharp endpoints. All bounds allow arbitrary approximant volume and either sign of t. The relative mass outside the band is O(t²).

## One-link bound from the raw vacuum equation

For a finite approximant write H = K_l + H_c + V_l for one link l, where H_c acts only on the other links and V_l contains the active incident plaquette terms. The latter is a real bounded multiplication operator of norm at most v; omitting boundary terms only lowers that bound. Let P_l be the link Haar-vacuum projection and Q_l = 1−P_l. The Haar integral of the fundamental character in this link is zero, so P_l V_l P_l = 0. With E_c = inf spec H_c the raw ground energy E satisfies E ≤ E_c: a product Rayleigh trial with that constant link factor has zero incident expectation. The raw vacuum Ω is the one already used in the exclusion (strictly positive and gauge invariant); the trial need not be a physical state.

The projection Q_l commutes with K_l+H_c, preserves its domain, and on its range the compression of H−E is bounded below by 3−v. Compressing the finite vacuum eigen-equation therefore gives `||Q_l Ω|| ≤ D ||P_l Ω||`. This is a bounded-potential perturbation of a self-adjoint compressed free-plus-complement operator; there is no inverse applied to a putative infinite-volume tensor factor. Taking the inner product of that eigen-equation with Q_l Ω and dropping ⟨H_c−E⟩ ≥ 0 also gives, for p_l = ||Q_l Ω||²,

```text
⟨K_l⟩ ≤ v p_l + v √(p_l(1−p_l)) ≤ v D² + v D = 3D².
```

Thus for the four links of the plaquette the probability outside their joint Haar projection is at most 4D². Wherever the ensuing variance bound is nontrivial this guarantees a nonzero projection. Its normalized vector differs in pure-state trace norm by at most 4D, and has independent Haar links on the plaquette. Haar mean and second moment of A are 0 and 1 by character orthogonality. Since ||A||∞ = 2 and ||A²−2||∞ = 2, we obtain |⟨A⟩| ≤ 8D and ⟨A²⟩ ≥ 1−8D. If the variance bound is nonpositive it holds trivially.

## Centered residual, limits, and spectral weight

In the unit-quaternion metric on SU(2), multiplication on either side and inversion are isometries. For fixed other links the plaquette character is twice a rotated unit-sphere coordinate, so on each of its links K_l A = 3A and |∇_l A|² = 4−A². The magnetic terms commute with multiplication by A. The product formula for K_l = −Δ_l gives

```text
(H−E−12) AΩ = −2 Σ_(l in p) ∇_l A · ∇_l Ω.
```

This is an operator-domain identity in finite volume: the vacuum belongs to the Laplacian domain on the compact rotor manifold, and smooth bounded multiplication preserves that domain. Orthogonally projecting off Ω commutes with H−E−12 and gives exactly its action on (A−⟨A⟩)Ω, without a centering penalty. By pointwise Cauchy–Schwarz and the one-link kinetic estimate the squared residual is bounded by 4·16·(4·3D²) = 768D².

Local state convergence passes the variance bound and total mass to the infinite-volume local vector. The local-vector resolvent convergence applies as in the exclusion (the centering constants converge); approximate the nonnegative function (λ−12)² from below by nonnegative compactly supported continuous cutoffs. This passes the *upper* bound on the integral without asserting convergence of second moments. On the upper interval λ ≥ H_hi the integrand is at least (H_hi−12)². The previously excluded gap and absence of the centered vacuum atom then yield the asserted first-band bound. The limiting local probe and the band projector are both in the physical subspace of the prior note. No infinite-volume differentiability or pointwise vacuum wavefunction is used.

A simpler variational argument replaces a link factor by its Haar vacuum while retaining the complement marginal. It bounds ⟨K_l⟩ by 4(d−1)|t|; paired with the first moment, `∫λ dμ_finite = 16−4⟨A²⟩`, it already proves positive first-band weight. The stronger compressed equation above also gives the quadratic upper-band leakage estimate. Neither approach identifies a particle pole or controls |t| away from the stated window, the temporal Wilson-limit identification, or the continuum Yang–Mills mass gap.
