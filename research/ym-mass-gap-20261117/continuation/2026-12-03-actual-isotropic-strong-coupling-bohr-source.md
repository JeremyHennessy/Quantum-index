# The genuine isotropic bare-action source has a fixed-grade positive-Bohr bound

Track A. The [fixed-spatial temporal derivative bound](2026-12-03-actual-wilson-temporal-grade-bohr-suppression.md) does not by itself estimate a source containing magnetic plaquettes. A one-parameter continuation of the *full* spatial weights extends the quadratic Bohr factor to the complete bare coupling derivative, including the original spatial half-weights, at fixed regulator and small isotropic coupling. This is a weak statement about **strong lattice coupling**, not the physical isotropic weak-coupling limit.

At fixed finite nondegenerate SU(2) spatial lattice write T_b=M_b K_b M_b, with temporal parameter b and spatial parameter s(b), real analytic near b=0 with finite s(0). Here K_b is normalized by its trivial single-link scalar, and M_b is the exact spatial multiplier exp(s(b)F/2) for the full spatial plaquette sum F. The actual isotropic choice is s(b)=b. M_b² has uniform positive lower and upper bounds near b=0 at this fixed volume. The all-link center flip still commutes with Gauss and both factors, so within parity ε the operator b^−ε T_b is norm-analytic in b at zero, with finite-rank Taylor coefficients. This time it need not be analytic in b²: the spatial deformation generally has a linear term.

Comparing the eigenvalues using K_b^(1/2)M_b²K_b^(1/2) brackets each fixed grade-q cluster by Θ(b^q) with exact kinetic grade multiplicity. Within parity, remove each nonzero limiting finite-rank Riesz block, transport the complement to a fixed space, and divide the residual by b each time its constant coefficient is zero. Applying finite-dimensional Rellich analyticity to the resulting fixed grade block yields an analytic eigenbasis ψ_j(b) through b=0, with ||∂_b ψ_j||≤C_q. This is the direct proof with variable M_b, not a bound obtained by differentiating an operator eigenvalue comparison. It remains valid at internal crossings; constants can depend on the chosen graph, grade, spatial analytic path and neighborhood.

At the reference b write A=T_b/Λ and B=T_b'/Λ. The latter is exactly the single-strip derivative of the whole kernel: it includes the temporal derivative and both spatial half-multipliers weighted by s'(b), with at most an additional scalar multiple of A from the kinetic normalization. In particular s(b)=b includes the original isotropic bare action. Between distinct eigenvectors in the same grade,
```
B_ij=(λ_j−λ_i)⟨ψ_i,∂_b ψ_j⟩,
|B_ij|≤C_q |λ_i−λ_j|≤C_q b^q a |E_i−E_j| .
```
Here λ_i are those of A and E_i=−log λ_i/a. For the true period N, define the positive same-grade reflected weight of this source using two distinct marked strips (take genuine positive blank gaps to avoid coincident spatial half-marks). On 0<|E_i−E_j|≤δ it satisfies
```
Z_N^(−1) Σ λ_i^g λ_j^h |B_ij|² ≤ C_(q,N) b^(qN) a²δ²,
g+h=N−2.
```
No diagonal source amplitudes are used. If s is an analytic function of b² instead, the previous analytic eigenvector argument in z=b² applies and restores two powers of b in this squared-weight bound. Thus including an order-one magnetic derivative loses the extra b² in this proof, but not the quadratic small-difference factor.

The magnetic term alone is a different operator. At fixed b a variation of s yields a sandwich derivative, with an offdiagonal factor proportional to λ_i+λ_j, not λ_j−λ_i. The conclusion above is about the combined derivative along the actual analytic path, not a termwise claim about arbitrary local magnetic sources or spatial and temporal stresses. This is also not the complete physically normalized local scalar stress trace, whose coefficients and contact structure still need to be matched. A finite-regulator Rellich argument can tolerate crossings in many models, including finite truncations of gapless models. There is no uniform variation radius or eigenvector derivative bound here as regulator or volume grows, nor at b→∞, no removal of zero-frequency terms by fiat, and no inferred inverse moment. Independent internal review checked exact magnetic source inclusion, analytic reduction and original-period exponent.
