# Independent plaquette wave packets in the first fixed-spacing band

In the untruncated SU(2) Wilson Hamiltonian on the infinite spatial lattice (d=2 or 3), use the fixed-spacing, sufficiently small magnetic coefficient window of [the physical spectral exclusion](LOCAL-THERMODYNAMIC-GAUGE-SPECTRAL-EXCLUSIONS.md). This complements the [one-plaquette bound](LOCAL-PLAQUETTE-FIRST-BAND-WEIGHT.md) by treating all finite superpositions with one common coupling window and a coefficient-norm estimate. It establishes at least binom(d,2) copies of the regular translation representation in that band. It does not identify their span with the full band or prove that it reduces energy, and is not a particle dispersion or continuum mass-gap result.

## Gram and energy forms

Index elementary plaquettes by a basepoint x in Z^d and an ordered positive coordinate pair i<j. Each geometric oriented-as-chosen square appears exactly once. Let A_p be its fundamental trace; let B_p=A_p−ω_t(A_p) and h_p=B_pΩ_t in the infinite-volume physical GNS representation. For a finite complex coefficient family a, write h(a)=Σ_p a_p h_p. The bounded covariance matrix G has entries ω_t(B_p B_q).

At t=0 the vacuum is independent Haar on links, and each A_p has Haar mean zero, norm one in L², and is orthogonal to A_q for p≠q: some link occurs in exactly one of two distinct elementary squares and integrating it kills the product. Each matrix entry converges to this free value as t→0 by the single-link estimate: for the ≤8 links in a fixed union, the Haar-vacuum product projection has leakage at most 8D². A bounded observable on that union has expectation error tending to zero uniformly over those finite approximants containing it, hence also in the limit.

To sum the long-distance covariances, use [Yarotsky's Lemma 1 and Eq. (16)](https://arxiv.org/pdf/math-ph/0411042#page=9) in the outgoing-cell model. Fix a cluster parameter 0<ε<1 sufficiently small for that expansion, and then shrink |t| so that all perturbations lie in its fixed smallness ball. The bound in (16) has a constant for this fixed cluster expansion and decays as ε to the distance between cell supports; each probe uses only three anchor cells and has norm at most two before centering. Thus the entries G_pq are dominated, as a function of relative anchor displacement, by a summable exponential independent of t in the shrunken window. Dominated convergence for the finite orientation types and the displacement sum yields uniform absolute row sums of G−I tending to zero; Hermitian symmetry gives the column bound. The Schur test gives ||G−I||→0 on ℓ² of plaquettes.

There is a stronger locality statement for the energy form. In each finite approximant ground-state integration by parts gives, for A_a=Σ_p a_p A_p, the exact first moment of its centered vector as

```text
∫ λ dμ_a,Λ(λ) = ∑_l ⟨ |∇_l A_a|² ⟩_Λ.
```

Here the ground-state terms cancel via the vacuum eigen-equation; the magnetic multiplication commutes with A_a. The centering does not change gradients. The limiting matrix F_pq=ω_t(Σ_l ∇_l A_p · ∇_l A_q) is well-defined by bounded local functions. It vanishes exactly when p,q share no link. Each row has only a fixed number of neighbors. At t=0 the same formula or free integration by parts yields 12δ_pq, since each trace is a free Casimir eigenvector with total eigenvalue 12. The finite-range analogue of the preceding Schur argument gives ||F−12I||→0. The local-vector resolvent limit and nonnegative compact cutoffs increasing to λ show ∫ λ dμ_a≤⟨a,F a⟩ for every finite a. Equality is not needed.

## Projection and translations

Choose one common smaller nonzero coupling window with ||G−I||≤1/16, ||F−12I||≤1/4, and η≤1/40. Write L=12(1−η), H_hi=18(1−η), and let P_1 be the spectral projector onto the first interval of the physical exclusion. The measure of h(a) has no vacuum component and support lies in that interval or at energies ≥ H_hi. Thus

```text
(H_hi−L) ||P_1 h(a)||² ≥ H_hi ||h(a)||² − ∫ λ dμ_a.
```

The numerator is at least `[(351/20)(15/16)−49/4] ||a||² = (269/64)||a||²`, and 0 < H_hi−L ≤ 6; the upper estimate follows from contraction of P_1. In particular

```text
(269/384) ||a||² ≤ ||P_1 h(a)||² ≤ (17/16) ||a||².
```

The synthesis map T:a↦P_1 h(a) therefore extends to a bounded injective map with closed range. Because translations preserve the ground state, commute with the limiting Hamiltonian and translate the plaquette labels while preserving orientation, T intertwines the shifts. Its polar isometry `T(T* T)^(−1/2)` intertwines the same representations. Fourier transform of the coefficients gives binom(d,2) copies of L² of the Brillouin torus with Haar measure, embedded in the physical first band as a representation of translations. This is an almost-everywhere lower bound on the multiplicity of the absolutely continuous part of the translation representation restricted to that band. It does not show a particular sharp energy, a spectral atom, cyclicity, upper multiplicity, or invariance of the range under energy. In particular the single-site isolated-energy assumption of Yarotsky's Theorem 4 cannot simply be substituted: the free physical trace uses several raw cells, and the corresponding raw energy has other channels.
