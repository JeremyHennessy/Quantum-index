# Exact recoupling blind spot for matched tensor-tree summaries

December 10, 2026 UTC · Track B additive audit, base `f5474d170ba5c575f4a19681c51d59a47b96bb90`. The frozen manuscript, readiness B and Track A open obligations are unchanged.

## What the primary papers establish

| Primary source and exact locator | What is established | Implication for frozen Theorem 2 |
|---|---|---|
| [Atis Yosprakob, PTEP 073B05, arXiv:2311.02541v2 §3.2, Eqs. (3.13)–(3.24)](https://arxiv.org/html/2311.02541v2#S3.SS2) | In arbitrary dimension, the link integral decomposes the incident plaquette representation products by Clebsch–Gordan, uses group orthogonality, and assembles the closed site index network using representation-labelled tensors. This is exact algebra before character or bond cutoffs. | Credit exact gauge reduction and recoupling. Exact coefficients can represent a marked calculation once the insertion is specified. The identity does not bound the relevant approximate projector on the actual low Wilson transfer band. Its internal labels are plaquette-product labels; they are not a numerical cutoff certificate for the physical star's partial diagonal Casimir at the kinetic midpoint. |
| [Yosprakob and Okunishi, PTEP 033B06, arXiv:2406.16763v2 §2.3 Eq. (2.27), §3.1 Fig. 3 and Eqs. (3.1)–(3.2), §3.2](https://arxiv.org/html/2406.16763v2#S3.SS1) | Traces internal matrix indices in the local tensor; multiplies by plaquette character weights; uses small representation sets and HOSVD/ATRG bond cutoffs. Tests average plaquettes and finite-temperature Polyakov susceptibility of actual 2+1D models numerically. Figure 3 is an initial one-mode singular spectrum. | Close precedent for practical exact-to-truncated tensor workflows and observable evaluation. It does not assert a uniform signed original-period error, a native half-step large-action bound, or deletion of **low** proper-subset color at finitely many separated 3+1D stars. The construction below concerns information in selected spectra/marginals alone; it does not contradict the method using actual tensors and their bases. |
| [Dziarmaga, arXiv:2605.09385v1 §§II–IV and VI](https://arxiv.org/html/2605.09385v1#S2) | Cutting an index gives ambient state vectors and a Gram metric. Exact null relations allow representations of the same assembled state with reduced bond dimension; low metric modes permit an optimized approximation. The numerical thermal example treats a **two-dimensional spatial** Z₂ model through an iPEPS purification. | Environmental metric/error is much closer than a bare list of local singular values, and cannot be classified as bare local SVD. Nevertheless its metric concerns one represented state, not all vectors in the physical low Wilson spectral subspace; it assumes or measures the metric of the candidate removal, not the uniform actual Wilson estimate on that metric. It does not give the marked exponential blank cost plus normalized all-common-energy signed comparator. |
| [Draper–Gupta, arXiv:2610.23681v1 §3.3 Eqs. (49)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) | Original-period extraction of fixed-intertwiner/link-irrep data at a chosen slice; a cut-adapted basis can resolve the projector by a sum over selected outcomes. | The physical observable itself is not new. The data if resolved in the right recoupling can detect the example below. The [prior single-cut audit](SITE-SINGLET-SEAM-DOES-NOT-IMPLY-DELETION-2026-12-07.md) separately shows that even full-period single-projection probabilities are insufficient for the whole-band norm. |

## Exact comparator: agreement on every edge of a fixed tree is insufficient

Let Vₙ have highest weight n ≥ 1 and dimension d=n+1. In two equal carriers the unit invariant cup is
```
Ωᵢⱼ = d^(−1/2) Σ_(r=0)^n (−1)^r eᵢ(r) ⊗ eⱼ(n−r).
```
Use the six outward carrier order and the trivalent recoupling tree whose three terminal pair branches are 12, 34, 56. Define two invariant unit tensors
```
u = Ω₁₃ Ω₂₅ Ω₄₆,    v = Ω₁₄ Ω₂₆ Ω₃₅.
```
No pair within the chosen tree is a cup in either state. Tracing either member of a cup leaves I/d; distinct cups factor. Thus on each leaf the reduced operator is I/d, and on each terminal pair it is **exactly** I/d² for both states, not merely isospectral. The complementary sides have the same nonzero spectra by purity. The complete singular values of the flattenings across all edges of the tree and the **reduced matrices on its smaller sides** agree. They give the same probabilities for every outcome of each individually recoupled Casimir on those sides. No equality is asserted for additional cuts or the reduced matrices on the complementary large sides.

Let P_S(K) be the inclusive highest-weight cutoff, with 0 ≤ K < n and r=1+floor(K/2). Then
```
(⟨u,P_13(K)u⟩, ⟨v,P_13(K)v⟩) = (1, r²/d²).
```
The first pair is an actual spin-zero cup; in v the two legs are halves of distinct cups. The allowed irreps of the latter pair have dimensions 1,3,…,2r−1, once each. At K/n → 1/4 the two numbers approach 1 and 1/64. Any estimate using the common tree data alone has at least (1−r²/d²)/2 worst-case absolute error by the triangle inequality. This strengthens the older same-diagonal comparator in a distinct direction: it fixes entire smaller-side matrices for the complete selected tree and the difference tends to 63/64.

There is also a strict triple example. The set S={1,2,3} contains one cup in u plus a free leg, hence has total highest weight exactly n. In v its three legs come from distinct cups and the marginal is I/d³. Its low probability there is
```
d^(−3) Σ_(0≤j≤K, j≡n mod 2) (j+1)².
```
First couple two Vₙ's to V_(2i). For j<n of the right parity the admissible i's run inclusively from (n−j)/2 to (n+j)/2, hence V_j has multiplicity j+1. Multiply by its dimension. The probability tends to 1/384 at quarter cutoff, by the Riemann sum with step two. Thus u has no low weight where v has positive weight (when the parity-adjusted admissible set is nonempty). Both calculations use the same fixed tree.

The construction is a bona fide lattice Hilbert-space comparison: at a nonaliasing cubic site use three square loops through that site, taking outgoing quadrant pairs (+x,+y), (+z,−x), (−y,−z). Their arms and far corners are distinct away from the center. Assign label n to every loop edge and zero elsewhere, use normalized bivalent intertwiners at the other vertices, and put u or v at the center. Choose the incoming dual identifications consistently. Peter–Weyl orthogonality of the normalized edge matrix coefficients gives an isometry from the central invariant tensors, and the gauge-invariant partial Casimir acts on its chosen central factors before that map. The individual link labels are fixed exactly. These are physical **kinematic** test states, not claims about their Wilson spectral energies or the Wilson Gibbs law.

## Disposition

Classical cup/recoupling geometry and exact reduced tensors are prior art; this small comparator is a direct consequence, not a standalone originality candidate. It explicitly falsifies replacing the native crossing projector by fixed-tree reduced data, even perfect marginals on one selected side of every branch. Exact tensor contraction in a changed basis, a source-specific environmental metric, or full knowledge of state coefficients need not have this blind spot. Nothing here defeats those stronger inputs or shows their estimates are uniform in the original Wilson transfer. The manuscript's eligible distinction remains the *quantitative* interacting isotropic midpoint estimate plus original-period error through nonreducing deletions; its priority remains unresolved. No source-decay, inverse-moment, mass-gap or readiness upgrade.

Verification: [exact signed integer cup partial traces and independent weight-difference ranks](verify-matching-tree-marginal-blindness.mjs); 2,084,852 exact entries/rank assertions, with explicit tensor dimensions 2 to 9 and weight ranks through n=44. These are two arithmetic checks of the analytic calculation, not independent peer review.
