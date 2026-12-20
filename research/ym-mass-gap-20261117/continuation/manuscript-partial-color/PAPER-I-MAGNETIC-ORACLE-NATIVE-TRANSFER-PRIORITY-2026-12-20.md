# A magnetic Hamiltonian oracle is not a native Wilson transfer deletion

Track B · December 20 UTC · additive audit, no change to manuscript or readiness B.

## Published source and exact overlap

[Draper, Block Encoding Non-Abelian Lattice Gauge Theory, arXiv:2608.17115v1](https://arxiv.org/html/2608.17115v1), §2 Eq. (4) applies an **upper** bound on the sum of incident link Casimirs and keeps the local singlet index. For SU(3) the examples use B=6 and B=9. The sum is scalar on a fixed link-representation fiber; it does not resolve a proper-subset fused spin within that fiber. §2 Eqs. (5)–(6) give the fundamental plaquette transition as a product of vertex factors, accounting for the singlet multiplicity. §4 encodes the actual signed generator matrix on the specified truncated space by two preparations and a core swap; §8 Eq. (31) discusses implementing its real-time Hamiltonian dynamics. These are relevant prior techniques; we do not claim novelty for plaquette recoupling, retaining site multiplicities, or implementing signed matrix elements of a truncated Hamiltonian.

The reported algorithm is given a truncation; it does not establish the accuracy of the chosen Casimir cutoff at the continuum limit, or bound deletion of low fused partial color from a positive native Euclidean transfer. §§2 and 9 explicitly distinguish the chosen examples from continuum requirements. The manuscript estimates originally normalized repeated proper-cut defects and then compares actual spectral and signed traces. Conversely those estimates do not produce an efficient plaquette oracle or a circuit cost. The following exact comparison tests a narrower potential implication beyond a difference of terminology.

## Correct-slot witness in the actual compact group

Work on a fixed nondegenerate even periodic spatial cubic lattice, with normalized probability Haar and physical gauge invariance. The electric convolution K is normalized to fix the constant; its link multipliers on SU(2) label j (highest weight) are x_j=I_(j+1)(β)/I_1(β)>0. For one plaquette p and integer j≥0 write f_j=χ_j(U_p). They are orthonormal by integrating any one plaquette link and then using character orthogonality. K f_j=λ_j f_j with λ_j=x_j^4. Use a proper subset of the incident ends at one vertex of p containing exactly one of the two links of p there. Let P delete the fused labels ≤k on that subset, i.e. P is the projection **onto** the removed labels, and Q=1−P retains the other states. The fused projector is gauge invariant on the physical space and commutes with K: the actions on the other endpoint commute and local full rotations conjugate the subset action without changing its central projector. The plaquette function f_j has exact subset label j since only one of its active legs is in the subset. Thus for n=k+1 the state f_n is retained and f_(n−1) is removed.

Let V=Σ_q χ_1(U_q) be the full original magnetic multiplier and T(s)=e^(sV/2) K e^(sV/2). Then for every k≥0
    <f_(n−1), P V f_n> = 1 .
For the term at p this is the Clebsch–Gordan identity χ₁χ_n=χ_(n+1)+χ_(n−1); for every other plaquette q integrate a link of q outside p, which kills its fundamental character. This is a two-sided physical cut insertion on the same site Hilbert space, not conversion between a site projector and an untransported kinetic-midpoint one.

An exact oracle for the retained Hamiltonian generator QVQ, plus the exact retained electric K_Q=QKQ, would implement the split step
    T_gen(s)=e^(sQVQ/2) K_Q e^(sQVQ/2)
on Ran Q. The operator obtained by compressing the true original step is instead T_step(s)=Q T(s) Q. Put G=QVPVQ. Their first-order coefficients agree, but the s² difference is exactly
    (G K_Q+K_Q G)/8 + QVP K_P PVQ/4,      K_P=PKP.
This follows by expanding the two exponential halves separately, without substituting a Hamiltonian limit. In the physical state f_n the coefficient equals
    [λ_n ||P V f_n||² + <P V f_n,K P V f_n>]/4 ≥ (λ_n+λ_(n−1))/4 > 0.
Positivity is only used on this quadratic form, not claimed for the full coefficient (the anticommutator alone need not be positive). On the even torus the exact sign transformation that flips every spatial plaquette commutes with K and the subset projector. Since f_n is its eigenstate, the witness expectation is even in s; the remainder at fixed regulator, β and cutoff is O(s⁴). For only one active magnetic plaquette the displayed lower coefficient is exact by the character product. At k=0 the discarded intermediate state is the actual electric vacuum of eigenvalue one and the witness coefficient is already ≥(1+λ_1)/4.

This demonstrates a genuine return through the excluded fused sector for the actual compact transfer. The result is not a lower bound on the signed-source difference of the frozen theorem, and small-coupling remainder constants here do not authorize an isotropic, large-volume or moving-cutoff limit. For fixed β and k→∞ the displayed coefficient itself vanishes. The point is that the already-truncated generator does not carry the return matrix elements and cannot be identified with the native finite-step deletion. A faithful full generator with the removed-to-retained blocks, suitable bounds, and a separate native clock comparison would be different input.

**Disposition:** usual projection/compression expansion and character algebra are standard. Draper's efficient generator encoding is genuine prior art; the interacting proper-sector Wilson estimate at the original clock is not obtained by substituting this oracle. The local separating witness is an exact scoped comparison, not a certified originality or peer-review claim. Readiness B, frozen manuscript and main unchanged.

**Replay:** [exact arithmetic](verify-magnetic-oracle-native-transfer-2026-12-20.mjs) checked 24,576 assertions for the second-order matrix identity, positive vacuum-return floor, and invariance/zero-return control. The character and projection argument above, not these fixtures, establishes the actual Wilson application.
