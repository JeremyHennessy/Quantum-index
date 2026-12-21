# Summable dressed-source transport debit over every original common energy

Track A C/D1 · base `afb8c39c691c7b1ad01b0edc30a66c59557d5046` · actual compact Wilson Hamiltonian at finite spatial volume and fixed spatial regulator, continuous time, same original Gibbs state at every step. The [per-window dressed lift](2026-12-21-wilson-dressed-common-energy-schur-lift.md) can be applied to **all** thermal transition windows at once without multiplying its error by the number of windows, band ranks or a total heat trace differing from the physical denominator. This pays a specific transport debit in the inverse-fifth sum; it does not pay the retained signal or give a stand-alone reduced Gibbs certificate.

## 1. Allocate every small positive difference exactly once

Let K=H−E₀≥0, β the original thermal period in Hamiltonian time units, Z=Tr exp(−βK), and ρ=exp(−βK)/Z. For 0<b≤1 in a fixed energy unit, divide the original energy axis into half-open bands I_j=[jb,(j+1)b), j≥0. Let F_j include the complete original physical band into the full Hilbert space and let W_j=(F_j*ρF_j)^{1/2}, with zero matrix for empty bands. Bounded perturbation of the compact lattice kinetic operator gives a trace-class Gibbs state in finite spatial volume. In particular ∑_j ||W_j||₂²=1, including every high-energy band and every degeneracy. The subscript 2 here denotes Hilbert–Schmidt norm.

For `0<ω=E_out−E_in≤b`, if the input is in I_j then the output is in I_j or I_(j+1). The half-open convention handles boundary frequencies; ω=0 is never used. Take any bounded original source O and any measurable filter 0≤φ_b≤1 supported on (0,b]. In the exact original joint energy matrix of each allowed pair (i,j), multiply entries by sqrt(φ_b(E_out−E_in)). Call this contractive Hilbert–Schmidt map T_ij. If the chosen Bohr convention needs an additional factor 1−exp(−βω), put it into φ_b; it is positive and ≤1 here (see the [detailed-balance response convention](https://courses.physics.ucsd.edu/2020/Fall/physics210b/Kubo_Linear%20Response%20Theory.pdf)). Thus

    A_b² = sum_(j≥0, i=j or j+1) || T_ij(F_i* O F_j W_j) ||₂²

is the original filtered positive-frequency source weight, and for each ordered pair of original eigenstates that weight occurs once. We do not count window overlap by summing over enlarged common-energy intervals.

## 2. The true source-weighted ledger

For each j take the exact dressed lift L_j at the midpoint E_j=(j+1/2)b with its own local spin cutoff n_j. As in the previous derivation let V_j be the retimed retained coordinates of the *original* band. Define D_j=L_j V_j and B_j=D_j−F_j; ε_j is the previous bound for ||B_j||. All of these are defined on the original band subspaces, not on arbitrarily extended copies of the retained Hilbert space. Set

    A_dress² = sum_(j≥0, i=j or j+1) || T_ij(D_i* O D_j W_j) ||₂².

The strictly positive window map and W_j remain the original ones. In particular this is a dressed operator with original labels, not a replacement of the physical spectrum by an approximate clock, or a substitution of the reduced partition function. Exact matrix subtraction gives

    D_i* O D_j − F_i* O F_j = D_i* O B_j + B_i* O F_j.

No separately absolute change of the two time correlations is required. Let

    d_j² = (1+ε_j)²+(1+ε_(j+1))²,
    e_j² = ε_j²+ε_(j+1)².

Using contractivity of the entrywise filter, the reverse triangle inequality on the single direct sum of Hilbert–Schmidt spaces, and then the two-output support for each j,

    |A_b−A_dress|
    ≤ [sum_j d_j² ||O B_j W_j||₂²]^(1/2)
       + [sum_j e_j² ||O F_j W_j||₂²]^(1/2).              (1)

Here the second unweighted sum sum_j||O F_j W_j||₂² is exactly ||O ρ^(1/2)||₂², not a squared norm for the extensive operator with unknown cancellation. The first is a **source-weighted**, leg-specific graph error. It retains the correlation of the discarded part with O. A local or volume-uniform proof should control that first sum in its displayed form rather than assume the often large ||O|| is an acceptable substitute.

Nevertheless a genuine all-energy bound follows for a bounded source in fixed finite volume. With ε=sup_j ε_j finite, ||B_j W_j||₂≤ε||W_j||₂, so

    |A_b−A_dress| ≤ sqrt(2) ε [(1+ε)||O|| + ||O ρ^(1/2)||₂]. (2)

No factor depending on the number of occupied bins, total spatial volume in the normalizing partition, or the multiplicity of an energy level appears. The actual source norm may itself grow with spatial volume and refinement; (2) does not conceal that growth. Infinite sums converge by first restricting the original input index j to a finite range and using the bounds above. The discarded thermal mass tends to zero in the positive normalized Gibbs trace at fixed volume; this does not require that it be uniformly small in a volume limit. One can use (1) directly without removing any range of input energies.

## 3. Pay the inverse-fifth transport error, and state what still must be proved

Use the original spin threshold at each E_j. Choose N_j with a N_j(N_j+2)≥E_j+3J+4 in the fixed regulator's energy unit. Then for any n_j≥N_j the earlier one-shell recursion pays t_j≤2^(−(n_j−N_j+1)); d_j^Schur = a n_j(n_j+2)−J−E_j≥1 and ≥J. The earlier dressed source error has uniform coefficient ≤2 in this energy unit when expressed as ε_j≤2 b² t_j. The actual band around the midpoint has halfwidth b/2; using b is a valid upper bound. Increasing each n_j past N_j by ceil(log₂(1/b)) gives ε≤2 b³. No low-energy hypothesis on the retained neutral part is used. Increasing n_j for high common energy is essential; there is no claim that this is a small fixed-dimensional reduction. The interaction is exactly retained in each graph.

For b=2^(-k), let D_b be the right side of (2). Then

    sum_k b^(-5) D_b² ≤ C (||O||+||O ρ^(1/2)||₂)² sum_k b.

This proves summability of the **transport discrepancy in the square-root weight norm**. Without squaring a pointwise difference of squared weights, apply the triangle inequality again in the common dyadic ℓ² space: the original square-root shell sequence is weighted-summable if and only if the labeled dressed sequence is. This holds at each actual finite volume and regulator, for this adaptive family and finite β, with explicit source dependence. It does not assert that either of the two sequences separately has finite inverse fifth uniformly or even needs to in a limit. The spectral question is still precisely the **surviving dressed source's low-frequency weight**. The labels and Boltzmann weights in this device are original, so this is a transport identity with a usable error, not an independent computation of that weight from the retained dynamics. No full stress-tensor calibration, electric unbounded-form extension, native isotropic transfer limit or dense-state cover is supplied.

A suitable gapless comparator retains its low weight; a gapped extensive comparator at finite β may also retain near-degenerate excited transitions. Neither is incorrectly removed by (1). Keeping the original sum specifically avoids claiming that global heat-trace smallness, generic local equilibration, or simple projection proves a physical gap. Existing Ward, Maxwell, logarithmic, coherent/rare and sign/perimeter controls remain necessary. The decisive next step is to use the source-weighted first term in (1) or an actual Wilson comparison of the retained dressed packet, not to optimize another graph coefficient in isolation.

[Exact replay](verify-wilson-all-common-energy-dressed-debit-2026-12-21.mjs): 59,750 assertions on rectangular source algebra with unequal positive original weights, paired error bounds, and rational half-open bin assignment. The fixtures check the bookkeeping, not the Wilson physical spectral hypothesis.
