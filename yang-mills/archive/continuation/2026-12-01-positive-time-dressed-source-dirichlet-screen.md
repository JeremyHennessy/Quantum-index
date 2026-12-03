# Two positive-time source norms are enough for a dressed Wilson trial

**December 1.** Exact finite-regulator positive physical transfer result, with a transverse Maxwell negative/control case. This is a new sufficient use of separated Gram matrices after the [raw plaquette trial failed](2026-12-01-raw-plaque-spatial-trial-dirichlet-obstruction.md). The same matrices for an actual physical Wilson source remain unqualified.

Let H≥0 be the physical regulator Hamiltonian with vacuum removed from the sources, (U=e^{-aH}) and W the column map of finitely many actual centered vectors. Put (M_t=W^*e^{-tH}W), with actual positive-time correlations, not periodic Bohr data. Restrict to its non-null coefficient span; any kernel of the transfer is killed at strictly positive times. For (t>delta>0) set

    V=e^(−tH/2) W M_t^(−1/2),       K=M_t^(−1/2) M_(t−δ) M_t^(−1/2).

V is an isometry and (K=V^*e^{delta H}Vge I). This earlier norm measures the exponential energy moment of the dressed vectors, not the evident bare variance divergence.

## Form estimate and finite-delay retention in that span

[Hansen–Pedersen operator Jensen](https://arxiv.org/abs/math/0204049) for the concave logarithm gives (V^* H V le delta^{-1}log K). To justify an unbounded (e^{delta H}), truncate it spectrally above R: the compressed matrices converge by monotone entrywise forms and polarization, and their logarithms are continuous since they are bounded below by I. Then (1-e^{-aH}le aH), so on the entire dressed span

    V^*(1−U)V ≤ (a/δ) log K.

For (0le sledelta) one also has (V^*e^{-sH}Vge K^{-s/delta}), using operator convexity of (x^{-s/delta}) on positive numbers. It follows by representing inverse powers of order between zero and one as a positive resolvent integral and applying the same isometry inequality, or by the preceding Jensen theorem. The truncated negative powers converge boundedly. In particular the one-step Dirichlet matrix is at most (I-K^{-a/delta}) when (aledelta). For arbitrary fixed s≥0, scalar Jensen for a unit coefficient vector w gives

    ⟨w,V^* e^(−sH)V w⟩
      ≥ exp[−s ⟨w,V^*HV w⟩] ≥ ||K||^(−s/δ).

This is retention, a lower bound rather than a decay upper bound.

Consequently a separated lower anchor (M_tsucceq cI) together with a separate earlier upper (M_{t-delta}preceq CI), uniformly in the oriented cutoff/volume order, makes the [resolvent trial](2026-12-01-positive-resolvent-physical-source-test.md) pass the O(a) Dirichlet condition when the trial is its own normalized dressed vector. It avoids assuming a physical spectral threshold. A directional comparison (M_{t-delta}preceq R M_t) can also yield relative retention even if the absolute normalization is not yet established; that absolute qualification remains a separate obligation. At fixed finite regulator the identities hold whenever the Gram inputs exist; it is uniformity in physical times that is missing. Avoid division by unresolved small Gram eigenvalues.

## Maxwell comparator separates trial feasibility from the mass gap

For the [compact spatially smeared local Maxwell Wick square](2026-12-01-local-plaquette-time-smear-calibration.md), the scalar K is C(t−δ)/C(t), which is finite positive at all fixed positive t−δ. Thus the time-dressed Maxwell packet passes the exact same slow-trial criterion, although its normalized correlations have no positive spectral threshold. When t and t−δ both increase with fixed ratio, K approaches (t/(t−δ))⁸; when both go to zero at fixed ratio the power is 5. These follow from the actual separated integral, not from a coincident cutoff. This controls the ultraviolet failure of the bare trial without manufacturing a gap.

[Finite matrix fixture](2026-12-01-positive-time-dressed-source-fixtures.mjs) checked 1,536 inverse-power brackets and logarithmic form inequalities in two-channel positive spectra. Separate internal review verified null-span, domain and sign handling. **Next:** establish the actual Wilson upper/lower physical Gram comparison, or a controlled relative bound for a chosen source in a fixed physical time window, with real cutoff/volume evidence. Do not treat the simulated short-lag thermal numbers or the positive fixed-cube theorem as those data. This result is not an interacting distinction or a gap proof.
