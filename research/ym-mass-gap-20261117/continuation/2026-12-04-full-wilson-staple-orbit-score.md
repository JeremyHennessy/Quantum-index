# Full Wilson coupling: staple-label innovations cancel in a remote score pairing

December 4, 2026 UTC • Track A / C,D1 • base `e45b0727d8ff92540cb6e1baad20769bea886a07`. This examines the unpaid exterior conditional mean in the [full-strength temporal score estimate](2026-12-04-full-strength-wilson-temporal-score-innovation.md). A further part of that mean can be paid and, against a truly remote invariant source, removed exactly. A different, orbit-averaged contribution still survives; there is no decay claim for it.

## Actual Wilson geometry and orbit

Use the original periodic compact isotropic four-dimensional SU(2) Wilson law on a nonaliasing torus with at least three temporal sites. Select one spatial link trajectory X=(X_t), with direction x, and retain all other links E. Conditional on E the actual trajectory law has spatial field S_t equal to the sum of its four spatial staple targets and kinetic couplings O_t given by the two retained temporal connectors. Every plaquette is kept at its original coupling, including the periodic wrap.

Choose temporal sites I with no two adjacent even across the wrap. At time t in I select two spatial staples of X_t; in each staple the parallel retained x-link is distinct and each target is a fixed left/right translate of that link or its inverse once the other retained links are fixed. Swap the two targets by a simultaneous change of those two retained links. This is an involution preserving exterior product Haar (fix the unchanged links and use the bijective Haar charts for the two targets). The maps at different selected times commute since they use disjoint changed links and their chart parameters are unchanged by the other maps. The other two targets and both temporal connectors of the active trajectory are unchanged. As the swapped targets have the same sum as before, the **entire conditional X law** and its partition integral Z_X(E) are invariant, not just a first or second conditional moment. This argument requires the exact staple geometry; an arbitrary exchange of two ambient plaquettes need not preserve the law.

Let O be the finite-group orbit sigma algebra of E under these involutions. Given O, exterior Haar has uniform group labels (fixed-point duplicates do not affect conditional expectations). The actual Wilson exterior law reweights by Z_X(E) times the Boltzmann weight of plaquettes not using X. The first factor is orbit invariant. No retained plaquette contains changed links at two nonadjacent time sites; a purely spatial face uses one time and a temporal face uses at most adjacent times. Thus the remaining action on each orbit is a sum of separate one-bit contributions with all in-time interactions included. More explicitly, given a representative, each orbit bit independently takes values 0,1 with relative weights equal to the two positive local exterior Boltzmann factors. This is a disintegration of the actual exterior law, not unbiased swaps nor unconditional independence. Adjacent times generally do not factor.

## A paid part of the retained score, with exact remote cancellation

For each selected time t mark the first of the two swapped plaquettes, W_t=Re Tr(U_t)/2, or take the difference of the two. For the single-face case put m_t(E)=E[W_t|E], m(E)=Σ_(t in I) w_t m_t(E), and V=Σ_(t in I) w_t W_t. The invariant trajectory marginal implies
```
m_t(E) = <E[X_t|E], A_t(E)> ,
```
with the real quaternion dot product and the appropriate oriented target. On every orbit the first factor is invariant and the second depends only on the t bit. Therefore
```
Var(m|O) = Σ_t w_t² Var(m_t|O),
||Var(m|O)||_p ≤ Σ_t w_t² ||1−m_t||_(2p)²
             ≤ (C_p/β²) Σ_t w_t² .
```
Here the first inequality uses conditional variance minimization and contraction. The second uses conditional Jensen and the original one-face thermal action moment on its qualified pages; no extra assumption on the simultaneous exterior probability. For a signed difference apply the same argument with center zero and the two single-price moments. An unmarked term fixed under the swaps is unaffected by this projection.

For any square-integrable exterior G invariant under these swaps (e.g. a whole signed packet contained outside their changed links), exactly
```
Cov(G,V) = Cov(G,m) = Cov(G,E[m|O]).
```
The orbit innovation contributes zero, regardless of the distance to the packet. If G also depends on X but is invariant as a function of (X,E), its conditional expectation given E is invariant and pairs to zero with the orbit innovation as well; its separate within-X covariance is not thereby zero. For exterior invariant G, under a genuine affine seam-face tilt exp(θ V), the original-strength Hessian further splits as
```
(d²/dθ²) E_θ[G] |₀
 = Cov(G, E[Var(V|E)|O])
 + Cov(G, Var(m|O))
 + Cov(G, (E[m|O]−E V)²).
```
This follows by total variance conditional on O and the normalized squared-score identity. The first variance receives the previous thermal-clock square estimate, the second receives the present one, and the **last term is not paid**. For fixed L²(G) this controls each of the first two covariances by C ||G−EG||₂ β⁻² Σw_t². A running physical source needs a separate qualified source norm or separated reflection budget; no uniform coincident variance is asserted here. If V is the uniform sum of all four spatial faces incident on the active trajectory, its conditional mean is already orbit invariant. This method makes no progress on the remaining correlated mean for that uniform sum or on the full homogeneous seam.

## Sharp nonidentification by the complete conditional trajectory law

On actual Wilson exteriors set all temporal connectors to identity. Fix A=cos(u)+i sin(u) and take the four spatial staple targets at each time to be a prescribed permutation of (A,A*,1,1). These are independently realizable by the four distinct retained parallel links at transverse neighbors of the selected link, with other spatial links set to identity and each orientation resolved in its target chart. Every temporal schedule of these permutations has the **identical** conditional trajectory law, with constant h=2+2cos(u) and O_t=I. All such exteriors have full-support approximations at any fixed finite regulator. For the representative with X_t=I, every link is within O(u) of identity so every plaquette has defect O(u²), including temporal plaquettes at a slot where the permutation switches. This is not a lower probability estimate for a continuum ensemble.

By cyclic translation and simultaneous spatial quaternion rotation around the real axis, E[X_t|E]=m_h 1 for all t. For h≥7/2 the one-site conditional field is h·1+X_(t−1)+X_(t+1), with real component at least h−2 and norm at most h+2. The tilted Haar mean is its unit direction times a strictly positive function of concentration, bounded below for concentration ≥1: positivity follows by pairing opposite real parts, and monotonicity is the variance derivative. Thus m_h≥c>0 independently of N and β≥1. The conditional expectation of the fixed marked face follows the arbitrary prescribed label schedule, m_h when the label is 1 and m_h cos(u) when it is A or A*. For u=β^(-1/2) times a fixed small positive constant, their difference is bounded above and below by constants times 1/β. Switching the same label throughout the period moves the conditional mean of the accumulated face score by Θ(N/β), while **every** conditional statistic of X itself is unchanged. This falsifies reconstructing the marked-face exterior score from the full active-trajectory law alone.

The entire four-face trace (not just a selected marked face) can also move by at least cN/β under thermal-size prescribed exterior changes: compare all targets 1 to this angled configuration. Its mean per time is 4m_4 versus hm_h, and m_h is nondecreasing in h by d m_h/dh = β Var(Σ_t Re X_t)/N. Thus 4m_4−hm_h≥(4−h)m_4. Here the two conditional X laws differ; this must not be reported as the same-law counterexample for the uniform sum.

## Decision

Actual orbit innovations of the partial directional score are removable for truly invariant remote pairings, and an exact same-law control falsifies replacing a marked score by a statistic of the active trajectory law. The remaining orbit conditional mean still remembers neutral geometry. This calculation supplies neither ambient typical alignment nor a source-weighted bound at fixed physical separation, and is compatible with gapless controls. It does not establish the inverse trace moment or a physical gap. Shift away from conditional-score innovations toward the orbit-invariant angular/neutral terms, or resume the independent manuscript rank problem in the next available batch.

Independent internal mathematical review checked the genuine geometry, Gibbs orbit factorization, cancellation, and pointwise control. [Fixture](verify-full-wilson-staple-orbit-score.mjs): 1,102 exact assertions of rational SU(2) target constraints and biased-orbit weighted moment identities; not a Wilson ensemble calculation or peer review. No change to the frozen manuscript.
