# Exact plaquette coherence obstructs a product-reference bridge to weak bare coupling

December 21 UTC · Track A C/D1 · actual periodic compact SU(2) Wilson Hamiltonian at continuous time. This tests whether the recently closed strong-electric vacuum estimate can be carried toward the weak-bare-coupling regime simply by enlarging independent reference cells or relabelling the magnetic term as small.

## 1. Two physical states invisible to every proper plaquette subset

Use a cubic torus of side L>=3 with one positively oriented plaquette per face. Write
```
 H=a K+κΣ_q(1−χ_q/2),       K=Σ_e K_e,
 χ_q=Tr_fund U_q,          K_e constant=0,
 K_e fundamental=κ_0>0.
```
Here a is the electric coefficient, κ the magnetic coefficient. Fix an elementary face p with four distinct links. Normalized product Haar makes the plaquette holonomy itself Haar. The gauge-invariant functions 1 and χ_p are orthonormal, ∫χ_p³=0 by multiplication of any one link by −I, and Kχ_p=4κ_0χ_p. Define
```
 Ψ_±(t)=(1±tχ_p)/sqrt(1+t²),   t>=0.
```
They are normalized smooth physical vectors. For any operator supported on a link set S missing even one link of p, the two expectations agree, including for forms on the common domain. Indeed the difference of density matrices is proportional to |1><χ_p|+|χ_p><1|. Tracing a missing plaquette link gives zero, since the matrix-valued Haar integral of the fundamental representation is zero while the other links are fixed. For unbounded local forms this reduced-state argument can be made on the finite-rank span of the constant and fundamental matrix entries on each of the four active links; all its vectors are in the needed electric domains. No ground-state closeness assumption is made and neither vector is being called a low eigenstate of H.

Every other face q misses some link of p in its support (no duplicate plaquette). Electric terms also miss such a link. Only the **actual magnetic face p** contributes differently. Its signed half-trace expectations are ±t/(1+t²); hence
```
 |<Ψ_+,HΨ_+>−<Ψ_−,HΨ_−>| = 2κt/(1+t²).
```
This works with the full magnetic interactions, not a quadratic approximation. The electric expectation is the same in both states, and for any link set X it is κ_0 |X∩p| t²/(1+t²) before the factor a. Neither center flips nor local tracing project the test out of the physical Gauss sector.

## 2. A quantitative lower bound for the residual perturbation

Allow a reference that is any sum of operators each missing some link of p. In particular this includes arbitrary unbounded, coupling-dependent independent-cell terms whenever p straddles two cells. Every such term's expectation difference is zero, regardless of how large its asserted cell gap is. A partition into independent link cells containing **every** face wholly in one cell would have to contain the whole plaquette-connected link graph in one cell, so a bounded cell partition on a growing cubic lattice cannot eliminate all split witnesses.

Suppose a residual decomposition Φ=Σ_X Φ_X with finite-range supports obeys local relative form budgets on both witnesses,
```
  |<Ψ_±,Φ_X Ψ_±>| <= α_X a <Ψ_±,K_X Ψ_±> + b_X,
  α_X,b_X>=0,  K_X=Σ_(e in X)K_e.
```
Only X containing all four links of p contribute to the contrast. Put B_p=Σ_(X⊇p)b_X and A_p=4aκ_0 Σ_(X⊇p)α_X. The previous exact difference yields for all t≥0
```
   B_p >= (κt−A_p t²)/(1+t²).
```
Maximizing is the largest eigenvalue of the real matrix with entries 0, κ/2, κ/2, −A_p: thus
```
   B_p >= (sqrt(κ²+A_p²)−A_p)/2.
```
For uniformly bounded local relative coefficients and incidence, A_p=O(a); as a/κ→0 the mandatory bounded budget is (1/2−o(1))κ per witnessed face. For bounded residual terms take A_p=0: at least κ/2 must be paid by supports spanning the missing plaquette coherence. A common rescaling multiplies a, κ, A_p and B_p together; it does not make the ratio small. This directly tests the ordinary local-norm or **electric-controlled** relative-form route used in the [strong-electric vacuum proof](2026-12-21-wilson-strong-electric-vacuum-gap.md) and the hypotheses of [Yarotsky, Eq. (2) and Theorems 1–2](https://arxiv.org/pdf/math-ph/0412040#page=3). It does not exclude a different non-product reference or a relative form norm with proved source-relevant intercell control instead of aK_X. In particular it does not assert that the two states are close to the true weak-coupling vacuum.

## 3. Scope, checks and next test

This exact compact witness is not a Maxwell approximation, neutral-sector projection, rare-field estimate, or argument from a spectral surrogate. It diagnoses a failure of a reference/perturbation budget; even a fixed **gapped** compact finite volume can exhibit the same contrast. It neither rules out physical mass generation nor proves it. The logarithmically soft, hidden-state and Maxwell examples remain controls on any claimed continuation from this identity to a spectral result. No stochastic rearrangement or normalized long-distance correlation estimate is being claimed.

[Fixture](verify-wilson-plaquette-coherence-bridge-2026-12-21.mjs) gives 6,970 passed exact combinatorial or numerical checks of omitted-link pairing, periodic support uniqueness and the optimized two-state inequality. The actual continuum of SU(2) variables is handled by the Haar/representation identity above, not simulated by center signs.

**Pivot:** A cell proof cannot simply budget the straddling magnetic coherence as a small conventional error. The remaining task is to estimate it in the actual correlated vacuum (for the unchanged signed source), or construct a reference whose nonlocal/cross-cell term already carries the plaquette coherence and admits an independently justified approximation. The fixed-regulator strong-electric theorem, finite-period thermal bands, weak-coupling moment, and dense-family threshold stay distinct.
