# Joint angular and matched physical-energy bound on the signed Wilson source

Track A. The [signed angular bound](2026-12-03-signed-native-thermal-scale-angular-jumps.md) remains valid after matching physical spectral bins, with a multiplicative Gibbs-overlap gain. The energies are those of the actual Wilson Hamiltonian. Angular labels are not identified with energies, and the order of the two tests matters. This is not a bound on the full small-frequency weight.

Use the original physical vacuum-normalized A, Z_N=Tr A^N, N divisible by 8 with ℓ=N/8>1. As before X is the entire original signed native packet with inner padding of total length N/4−d, and ||X||₄≤q₄ Z_N^(1/4) from the qualified separated four-copy test. On the two external loops take mutually orthogonal spectral projections P_i and separately mutually orthogonal Q_i for A (or H=−a^−1 log A), in a one-to-one matched list. Define π(P)=Tr(P A^N)/Z_N and
```
W_M = Σ_i P_i A^ℓ X A^ℓ Q_i,
O_M = Σ_i sqrt(π(P_i) π(Q_i)) ≤ 1 .
```
These are exact physical-energy filters on the genuine reflected source, not imposed on a kinetic prototype.

After independent complex rotations at the outer endpoints, retain one genuine blank step on each side: W_M(z)=(D_z A) Y (A D_−z), with Y_i=P_i A^(ℓ−1) X A^(ℓ−1) Q_i and Y=Σ_iY_i. Only the blanks are continued. Because N is even, the same positive-kernel even-cycle argument for the genuine one-sided step applies to its S_N norm, giving each exterior norm at most exp(CβΣ_e s_e²) Z_N^(1/N). No spectral P_i is rotated inside a blank and no sign of X is removed. Let δ=(ℓ−1)/N and 1/r=1/4+2δ=1/2−2/N. Ordinary Schatten Hölder gives
```
||Y_i||_r ≤ Z_N^(2δ) ||P_i X Q_i||₄ π(P_i)^δ π(Q_i)^δ .
```
For the possibly non-equal input/output projections, pinching onto the matching is a contraction of S₄ (introduce matched phases with independent phases on the complements). The blocks have orthogonal input and output supports, so their S_r powers add. Sequence Hölder (1/r=1/4+2δ) bounds their sum by the S₄ budget times O_M^(2δ), since (π(P_i)^δ π(Q_i)^δ)^(1/(2δ))=sqrt(π(P_i)π(Q_i)). Thus
```
||W_M(z)||₂/√Z_N ≤ q₄ O_M^(2δ) exp(CβΣ_e s_e²).
```
Positive convergence or S_r limits justify countably many bins from the finite case. For N=8 the middle blank is absent; read this without the overlap gain and with the usual zero projection convention.

The axis/Parseval and Clebsch–Gordan steps are unchanged and apply to the **physically matched vector** W_M. For simultaneous endpoint electric label displacements at least D_e on a selected set J, let F_J denote their orthogonal selection in the label-pair Hilbert–Schmidt decomposition. Then
```
||F_J W_M||₂²/Z_N ≤ q₄² O_M^(4δ)
    · inf_(0≤s_e≤1) exp[|J| log 4 + Cβ Σ_(e∈J)s_e² − Σ_(e∈J)s_e D_e] .
```
The derivation explicitly does not commute a label test and an A-energy test. One can choose matched windows genuinely contained in the desired physical differences, or use separate compatible matched tests with the triangle inequality. A sharp frequency mask cutting arbitrarily through energy-bin blocks is not silently declared to be a Schatten contraction or interchangeable with a label test.

For equal bins and their complete cover, O_M=1, including in the gapped XX comparison where small positive thermal Bohr differences survive and the compact 2D comparison where local plaquette marks have only a zero-gap plateau. Overlap alone cannot distinguish them. A useful small-O_M gain requires an independently established stagger of Gibbs masses (e.g. a true selection rule between disjoint sectors) or restriction to a known small thermally weighted band. Neither is established for the complete rotationally scalar source across near-degenerate same-bin states, and no inference to the unpaid connected exterior means is made. This closes the simple extension from angular screening alone to a small Bohr band: the central next task is direct source weight within those bins, not optimizing angular exponents. Independent internal reviewer checked original normalization, sequence exponents, matched signs, orientations and test order.
