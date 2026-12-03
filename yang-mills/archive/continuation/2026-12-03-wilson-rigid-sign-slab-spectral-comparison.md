# Full-coupling sign reduction through a physical Wilson slab preserves the low transfer band

December 3, 2026. The [restored-interface static orbit mask](2026-12-03-actual-wilson-restored-interface-sign-rigidity.md) can be imposed on **all eligible seams across a fixed physical slab**, not just one marked step. It also yields an actual operator comparison preserving the original low transfer energies at that scale. This removes one discrete obstacle with source and spectral normalization intact. It does not decouple the interacting continuous orbit or prove neutral decay.

## One true reduced seam, and the continuous marginal that remains

Let T be the original unnormalized positive normal Wilson transfer and r the static sign-orbit rigid probability on one step at full action, set to zero on the bad orbit as before. T_r denotes genuine integration on that step with the insertion r. The insertion is gauge invariant and unchanged by normal step reflection (plaquettes reverse or conjugate with real parts unchanged). Hence T_r and T−T_r are self-adjoint with nonnegative **position kernels**, and 0<=T_r<=T pointwise. They need not be positive semidefinite as operators. No site half-root is being treated as a positive position kernel here.

With the two endpoint fields fixed, integrate normal crossing links modulo the static signs that are constant along the original-time columns. The parts of the crossing action invariant under those signs remain in the kernel. On a good continuous orbit, write J_e=β Σ_t W_(e,t) for its Ising couplings in any representative. The normalized orbit count for the original step gives 2^(-v) Z_Ising(J); the reduced step replaces it by
```
1_(orbit good) · 2^(c_0−v) exp(Σ_e |J_e|),
```
with v connector vertices and c_0 components. This is exactly the good rigid-sign weight; it depends on the whole continuous orbit and is not a product law. Static signs are associated to the crossing links of one normal step only: every plaquette touching those links in the normal direction is on that genuine step. Conditional on all endpoint and continuous-orbit data, sign averaging therefore factors over distinct edited steps. For a source supported entirely in untouched windows and invariant under these particular edits, applying all r factors is exactly integrating the rigid representatives on all the specified steps. It does not alter the stencils or the original normalization of those signed source operators.

## Operator and low-energy comparisons without new positivity claims

Let Λ=||T|| and set A=T/Λ, A_r=T_r/Λ. The earlier source-weighted sign-rarity argument gives
```
||T−T_r||_(S_N) <= delta ||T||_(S_N),
delta <= [(1+exp(−β N_parallel))^(v−c_0)−1]
            + C |E| exp(−c β N_parallel)
```
on compatible even normal periods N, with constants uniform as N tends to infinity at fixed transverse regulator and beta (the ordinary-time extent N_parallel is transverse to our transfer). Take that limit of the Schatten norms, giving ||A−A_r||<=delta. Scalar kernel domination also gives ||A_r||<=1 by testing absolute values; this is not the PSD order A_r<=A. Since A>=0 and has top one, the largest eigenvalue λ_top(A_r) is at least 1−delta by the variational principle and all negative spectrum has magnitude at most delta. If delta<1/2, that largest positive eigenvalue is the operator norm; normalize by it to get Abar_r. Then
```
||A−Abar_r|| <= 2 delta.
```
Min–max for compact self-adjoint operators implies that every ordered eigenvalue λ_j(A)>=exp(−a E_*) persists as a positive ordered eigenvalue of Abar_r for sufficiently small delta. Its vacuum-relative physical log energy then differs by at most C delta exp(a E_*)/a. The statement is about eigenvalues and stable smooth spectral tests; it does not identify a sharp projector at a moving cutoff with no intervening spectral separation.

For any integer k the operator difference of A^k and Abar_r^k is <=2k delta by telescoping contractions. At k of order 1/a this vanishes faster than every mesh power on compatible logarithmic-running pages of polynomial transverse size and N_parallel∼1/a. To compare smooth physical-energy filters, one can take an even block k with k a tending to a fixed positive time. Powers of the at-most-delta-sized negative reduced spectrum then vanish; approximate any continuous energy test vanishing at high energy by a continuous function of the positive block exponential, using polynomial approximation on [0,1]. This gives a stable bounded energy test, not a division by small physical E. Alternatively for the bounded lattice energy proxies (I−A)/a and (I−Abar_r)/a the positive-parameter resolvents differ by at most 2 delta/(a ρ²), ρ>0; no limit uniform in ρ→0 follows.

## Same-period signed source preservation across a slab

In the original finite periodic trace, edit any k compatible whole blank steps with r, leaving the complete signed windows and their original four-source pads untouched. If edits vary by seam placement use the corresponding valid delta for each; no common diagonal relation is needed. The scalar domination of T_r by T and the even Schatten cycle give ||T_r||_(S_N)/Z_N^(1/N)<=1. The actual difference of the signed trace, divided by the original partition, is bounded by
```
q_F q_G · Σ_edits delta_j ,
```
by telescope and exact length allocation of the original genuine blank factors. The identity-source trace pays the same relative partition error without q_F q_G. Renormalize only when the sum d is less than one; the signed expectation error is at most 2 q_F q_G d/(1−d). These are ordinary step insertions, not fractional probabilities or multiple charges against a shared source pad. In particular an entire physical thickness of O(1/a) qualifying steps can be edited at once, with superpolynomial decay of the total signed error on the ordered tails. The statement does not assume this geometry for a source whose complete stencil occupies a step proposed for editing.

## Strategy decision

This supplies an actual full-coupling, full-physical-slab **discrete** reduction with a surviving low-energy comparison, rather than another microscopic sign certificate. The continuous orbit weight exp(Σ |J_e|), its correlated exterior means, and the coherent neutral spectrum remain. Neither this operator comparison nor smooth fixed-energy test stability pays the singular stress-trace inverse moment or excludes hidden low-energy states. The next useful move must control the continuous retained fields or an actual native spectral response, not further sharpen rare sign constants. Independent internal review checked normal reflection, period-to-operator limit, spectral perturbation, exact sign integration and signed-window allocation. [339 finite algebra checks](verify-wilson-rigid-sign-slab-comparison.mjs) exercise the scalar and operator margins. No originality claim for the general perturbation tools.
