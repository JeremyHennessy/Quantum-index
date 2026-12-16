# A two-time native test and second-order soft-shell comparison for the full signed Wilson mark

December 16 UTC · Track A D1 · base d45063e82c60563650533051291356b44933a173. Finite spatial regulator on the physical compact SU(2) Gauss space. This closes a source-comparison debit, not the interacting infrared estimate.

**Result.** For the complete electric-minus-magnetic Wilson cell (both terms retained), the difference of two *literal* native two-mark correlations gives an alias-free positive upper test on every actual positive soft shell. It removes every stationary pair exactly. For a fixed spatial stencil, or averaged over all normalized Fourier momenta, the actual native soft-shell amplitude and the explicitly kinetic-corrected site amplitude on the **same exact transfer** differ by at most C a²(1+η+η²) in forward norm, and by this bound times sqrt(min(1,2Bη)) in commutator norm. No inverse-frequency or common-energy cutoff occurs in this projected comparison. The measurable upper test uses only two physical separations at the original period; it does not assume these correlations are small. This is a stronger ordered-time comparison than applying the separated absolute O(a²) covariance discrepancy to each term and then dividing by the soft-shell factor.

## 1. Exact two-time positive readout

Use the notation and native mark placement of [the separated two-mark theorem](2026-12-15-wilson-two-source-separated-native-rate.md): temporal spacing a, even step count N, B=Na, exact Wilson transfer T, H=−log T/a, original probabilities p_i=exp(−B E_i)/Tr exp(−B H), real self-adjoint local signed mark P, normalized entries A_ji=2P_ji/(τ_i+τ_j). Here τ_i are the original transfer eigenvalues; this is entrywise and no inverse heat operator is applied. Write C^nat_s for two literal one-step marks with centers separated by s=ja and j−1 blank steps. By the three-power identity, their pair weights are exactly the canonical same-period weights for M_ji=cosh(aω/2) A_ji, where ω=E_j−E_i. M is used only under actual forward spectral projection or with strictly separated heat; it need not be bounded. The positivity is transfer positivity in the sense of [Lüscher](https://bib-pubdb1.desy.de/record/396349), not pointwise positivity of a signed mark.

Pairing each i→j with its reverse, for a≤s≤B/4 (and both marks separated), the exact difference D_s=C^nat_s−C^nat_(B/2) is
\[
 D_s=\sum_{E_j>E_i}p_i e^{-s\omega}\big(1-e^{-(B/2-s)\omega}\big)^2 |M_{ji}|^2.
\]
Every degenerate pair cancels (not only the vacuum or a diagonal). Centering either correlation subtracts the same mean square. There is no real-time phase periodization, so no wraparound contamination. High energy *differences* incur the displayed exponential and high *common* energies are still integrated against the same exact Gibbs law.

For a soft shell I=[η,2η], assume a≤min(B/16,1/(4η)); choose a lattice multiple s in [u/2,u] with u=min(B/4,1/η). Then sω≤2 and (B/2−s)ω≥Bη/4. Consequently
\[
 \nu_M(I)\le C D_s/\min(1,(B\eta)^2),\qquad
 \mu_M^c(I)\le C D_s/\min(1,B\eta).
\]
The second bound follows by the upper detailed-balance factor. This is an upper indicator; no spectral conclusion follows without an actual bound on D_s. For complex spatial Fourier marks use the real cosine and sine combinations (or the average of opposite orientations); the exact finite-torus Parseval statement below uses all momenta without assuming any spectral support restriction on them.

## 2. Direct soft-shell debit loses no inverse power

Use the **exact** expansion (2) of the separated theorem with C the site signed mark having D_e replaced by (1+1/b)D_e; the magnetic stencil is unchanged. Its tilted conjugation gives L skew of local thermal Hilbert–Schmidt norm ≤C_st a and Q, Q* of norm ≤C_st a². The kinetic comparison, finite native moment guard and all rates are those of that theorem, at the same original B and fixed spatial couplings. Denote by ‖F‖_I the forward square root of the sum of p_i |F_ji|² over ω∈I. On each admissible pair the weights τ_i/(τ_i+τ_j), τ_j/(τ_i+τ_j) have modulus at most one, and |tanh(aω/2)|≤aη. Restriction to I and contraction in the forward endpoint norm therefore give, before any division by a positive shell multiplier,
\[
 \|A-C\|_I\le C_{\rm st}a^2(1+\eta).
\]
This uses the norm of Q* in the same Gibbs state, not an unweighted inverse. Also ‖C‖_I≤C_st by the actual local electric second moment. Since cosh(aω/2) is bounded and cosh(aω/2)−1≤C a²η² when aη≤1/4, the exact placement multiplier upgrades the cut comparison to
\[
 \|M-C\|_I\le C_{\rm st}a^2(1+\eta+\eta^2).
\]
The triangle inequality gives the same bound on the absolute difference of shell amplitudes. Multiplying all squared summands by 1−exp(−Bω) provides the stated commutator factor. The topology of the high-common-energy Gauss space is unchanged; this argument is based on the locally bounded source-norm errors of the real Wilson mark.

The same estimate holds for the root of the full momentum mean of squared discrepancies, with a constant independent of volume for translated fixed stencils. Indeed the spectral cut, detailed balance, logarithmic difference weights, and placement multiplier are common linear maps on the space of source matrices and do not depend on momentum. Apply finite-group Parseval in the resulting endpoint norm to V⁻¹ᐟ² ∑_x exp(i k·x)(M_x−C_x), before taking the square root. Likewise, when one sums the exact two-time difference over all k, the real/non-real pairings restore the same identity for each on-site term and the volume-average estimate follows. This pays the complete signed comparison, not an identification of an individual momentum with the average or of an electric level with a physical energy.

## 3. Limits and controls

The second-order statement compares marks for precisely the same finite-time Hamiltonian. It does not compare that Hamiltonian to the ordered-time or isotropic continuum one. Removing the explicit electric correction costs another O(1/b) unless separately paid. Constants inherit the original-period local moment guard; no new uniformity in B, spatial coupling or normalization is asserted. The Euclidean indicator may carry real thermal pairs: the exact [configuration-blind compact control](2026-12-16-wilson-configuration-blind-cooling.md) gives a strictly positive contribution to D_s of order e⁻²ᴮ e⁻ˢᵋ (1−e^{−(B/2−s)ε})² from its two low lines. This is not convertible to vacuum suppression by one-time agreement. In Maxwell and logarithmically soft controls positivity and cancellation work in the same way without manufacturing a gap. Hidden states whose source matrix elements vanish remain invisible. No control of correlated exterior means, coherent fields, rare relative errors, or spatial/perimeter normalization is implicit. Next: bound the two normalized native correlations' difference by an actual interacting two-time estimate, or use the paid projected debit with a different genuine shell bound. The physical inverse-5/2 moment remains open.
