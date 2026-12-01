# If a mixed trace upper bound is proved, when does it transfer to the selected phase?

**December 1. Conditional implication, not an upper decay result.** The [pinned mixed lower anchor](2026-12-01-pinned-mixed-trace-fixed-delay-retention.md) does not determine the selected vacuum or exclude soft positive energy.

## Point packet and spectral moment continuity

Use the component positive-energy reconstruction described in [the November 10 assessment, §§6–6.2](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf), and phase continuity of fixed separated point correlations, full support on the compact phase space and mixture equality from [the pinned specification](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/ChallengeSpec.lean). Do not infer mixed clustering or use the selected theory to represent the lattice mixture.

Fix a difference of two scalar trace evaluations at fixed strictly positive heights, or a finite sum of point words of distinct points inside each word with positive reflection clearance. Interpret the point vector in each component OS space by smooth narrow mollifiers. Smoothness on compact crossed support with all distinct points makes the approximants Cauchy in OS norm, as seen by expanding the squared norm of their difference. Their time shifts act by the physical semigroup. Write ν_ξ for the spectral measure of the fixed point vector in component ξ and C_ξ(t)=∫e^(−tE) dν_ξ(E). A trace time difference removes the constant response; a general word needs separate qualification of any zero-energy piece.

At any fixed h>0 every C_ξ(jh), including j=0, is continuous in ξ because it uses only fixed distinct-point correlations. Moment zero is a separated reflected norm, not a coincident variance. Push the measure to x=e^(−hE) in [0,1]. The total masses are uniformly bounded by compactness. Polynomial approximation therefore gives continuity of J_ξ=∫φ(x)dν_ξ for every continuous φ, without assuming joint phase/point continuity for arbitrary smears.

## A finite-time small-ball bound and the all-phase implication

Fix 0≤b<b′ and choose φ between zero and one equal to one on E≤b and zero on E≥b′. Let ω_φ(r) be the uniform phase continuity modulus of J at radius r, and m_r=inf_ξ π(B_r(ξ)). Compactness and full support imply m_r>0 for each fixed r>0 by a finite r/2 cover. Every J_ξ within r of a given center ξ_* is at least J_(ξ_*)−ω_φ(r). On the other hand ∫J_ξ dπ(ξ)≤e^(b′t) C_mix(t), for the **same** mixed point packet. Hence

    sup_ξ ν_ξ([0,b]) ≤ ω_φ(r) + e^(b′t) C_mix(t)/m_r.

If C_mix(t_j)≤K e^(−m t_j) is established even just along a sequence t_j→∞, choose b′<m, send j to infinity at fixed r and then r to zero. Every phase, including a selected phase of measure zero, has no E<m weight for this tested packet. Its component upper prefactor is bounded by sup_ξ C_ξ(0), with no claim for other vectors. If the rates hold for a countable mollifier sequence with the same m and individual finite prefactors, positivity gives exclusion almost everywhere simultaneously for those smears. Convergence in the component OS norm yields point exclusion almost everywhere. The same point-moment continuity then extends it to every phase. This needs tested separated mixture identities for those smears, not uniform prefactors or arbitrary lattice point convergence.

A finite-time quantitative transfer needs quantitative phase-ball masses and moduli. If point-moment moduli were obtained, a Lipschitz cutoff in x admits degree-N Bernstein approximation of uniform error at most Lip(φ)/(2√N). With total masses ≤M, its induced phase modulus is bounded by twice M times that error plus monomial coefficient magnitudes times the respective moment moduli. The specification provides continuity but not numeric bounds of this type.

A [fixture](2026-12-01-point-phase-small-ball-fixtures.mjs) shows why finite-time mixed data can miss selected slow weight: in a uniform phase interval, a continuous triangular low-energy weight of width ε and height one at the selected endpoint leaves full selected slow weight but changes the mixed covariance on any finite window by at most ε/2. This is synthetic, not an actual Yang–Mills phase. The fixture also checks the small-ball expression in 1,548 comparisons. Separate internal review checked point clearance, probability continuity and sparse-time quantifiers.

**Decision:** retain this transfer rule for a genuinely proved mixed upper in the matching point or countable-smear class. No exponential upper, point-lattice convergence, density of these vectors or spectral gap is certified. Further work needs a genuine interacting upper or the first missing dynamical estimate, not another positive anchor.
