# Exact hard-Bohr lower-endpoint cut, uniform in period, and the surviving high-endpoint obstruction

December 9 UTC · Track A C/D1. The [previous symmetric charge](2026-12-09-native-soft-bohr-marked-cut.md) paid a Gaussian-resolved exclusion with an exponential in the period times frequency width. For the *lower physical energy endpoint*, this restriction can be removed altogether. There is an exact hard-window identity and an original-period excluded-source upper with **no period-frequency penalty**, no absolute-energy cutoff and no small global heat trace. A separate two-state control proves why the same unmarked Gibbs charge cannot generically pay deletion at the *higher* endpoint. Neither result bounds the retained neutral source or proves a stress moment.

## 1. Exact energy orientation and an asymmetric original-period charge

Retain the actual finite-volume [positive physical Wilson transfer](https://doi.org/10.1007/BF01614090), written `A=e^(−aH)`, an even original time count `N`, period `L=Na` and partition `Z=Tr e^(−LH)`. Let `ρ=e^(−LH)/Z` and take the [complete signed native reflection-even packet](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#1-native-source-and-original-clock) `P=P*` of `h` steps, `b=ha`, with `N>4h`. In particular `b=1` on that native physical clock; no new clock or unselected mark. Define
`B=Z^(−1/4)e^(−(L/4−b)H)P`.
This uses the actual bounded, guarded block insertion and does not introduce an inverse undressing operator. At finite lattice `B∈S₄` by the trace-class one-step Wilson transfer and at least a half-step in its left factor (as in the earlier report). Its exact Schatten norm is
`||B||₄⁴ = Z^(−1)Tr[e^(−(L/2−2b)H) P² e^(−(L/2−2b)H) P²] =: C_pair(L).`
The two **adjacent pairs of genuine signed packets** have `N/2−2h` blank steps between the pairs. Actual stencil blank guards separate the marks even in adjacent blocks. This is a nonnegative full original-period four-mark expectation by the trace identity, not a coincident variance, a factorization of Wilson paths, or a proof of a uniform continuum norm. Retain all conditional source normalization. The symmetric four-mark quarter-period norm in the previous report is a different observable.

Fix any band `I=(u,v]`, `0≤u<v`, with the source weight of [the ordered positive Bohr construction](2026-12-04-native-ordered-bohr-limit-fixed-frequency-certificate.md#2-positive-ratio-measure-account-for-wrap-by-an-atom), each unequal pair counted once. Select the matrix entries with `E_j−E_i∈I`, i.e. the left energy is the lower one, using the linear mask `M_I`. Exactly,
`S_I=ρ^(1/4) M_I B;     W(I)=||S_I||₂².`
Indeed the entry in the band is `Z^(−1/2)e^(−(L/2−b) E_i)P_ij` and its modulus square is exactly the original weight. The equal-energy block and opposite orientation are not added, no source is divided by its measured amplitude, and no smoothing changes a band coefficient. Multiplying by two is only for an explicitly doubled orientation convention.

## 2. Dimension-free band selection and excluded lower endpoint

For a real threshold `c` write `T_c X` for the entries of `X` with `E_i<E_j+c`. The allowed row sets of two columns are nested in their energy order, even with arbitrary degeneracy. For a finite corner put `Y=T_c X`. If column energies obey `E_i≤E_j`, entry `ij` of `Y*Y` equals entry `ij` of `Y*X`: on the rows allowed at `i`, `j` is also allowed. At least half the squared Hilbert–Schmidt norm of the Hermitian `Y*Y` lies in these weakly ordered entries, including complete degenerate blocks. Therefore
`||Y||₄² ≤ √2 ||Y*X||₂ ≤ √2 ||Y||₄ ||X||₄`.
This proof gives `||T_c||_{S₄→S₄}≤√2` for every shifted threshold; boundedness of triangle projections in Schatten spaces is classical [Kwapień–Pełczyński](https://doi.org/10.4064/sm-34-1-43-67). The difference `M_I=T_{−u}−T_{−v}` preserves the stated half-open endpoints and has norm ≤`2√2` on Schatten 4. Approximate by finite spectral corners in Schatten norm to obtain the full bound; neither a cutoff in the final Hilbert space nor a uniform energy-level multiplicity assumption is needed.

Let `Q=Q*=Q²` be any physical projection to be excluded at the lower-energy side, and `μ=Tr(ρ Q)`. It need not commute with the transfer or the band mask. Since `||Qρ^(1/4)||₄⁴=||Qρ^(1/2)Q||₂²≤μ`, Hölder gives the exact band statement
`||Q S_I||₂² ≤ 8 √μ ||B||₄² = 8 √(μ C_pair(L)),`
`W(I) = ||(1−Q)S_I||₂² + ||Q S_I||₂².`
The band selection occurs **before** applying `Q`; no band-commutator is silently dropped. This pays one exact projected component of the fully normalized actual source with the same original partition, independently of `L v` and allowing both endpoints to have arbitrarily large absolute thermal energies. It can use an actual currently qualified Wilson cutoff marginal measured in this same Gibbs clock. A bound such as `μ≤r²` gives `8 r√C_pair(L)` for this component. It does not assert that `C_pair` is already uniformly bounded or imply a small-frequency rate for `(1−Q)S_I`.

If a fixed-period positive spectral test has kernel bounded by `K_I` on the window under study, the excluded component for a commuting spectral cutoff can be paid by `K_I` times this bound. For a genuinely noncommuting projector this statement is deliberately only the **hard-mask followed by cut** bound above: an individual weighted spectral kernel can be treated by other Schur bounds, not by pretending the cut's norm is diagonal in both energies. The exact physical first inverse moment is not an unweighted fixed-bin quantity.

## 3. Why the other endpoint needs new source information

An abstract positive two-state transfer suffices to falsify the higher-endpoint analogue. Set `H=diag(0,ω)` with fixed `ω∈I`, choose the genuine length convention in coefficients `P=e^(−bω/2)X` with `X` the symmetric off-diagonal exchange, and let `Q_h` be the higher-energy projector. Then
`μ_h=e^(−Lω)/(1+e^(−Lω)),`
`||S_I Q_h||₂²=W(I)=e^(−bω)/(1+e^(−Lω)),`
`C_pair(L)=e^(−2bω)(1+e^(−(L−4b)ω))/(1+e^(−Lω)).`
The higher projection loses the complete resolved weight while `μ_h→0` and `C_pair` stays finite. In particular an upper by any constant times `√(μ_h C_pair)` needs exponential growth in the period at fixed `ω`. This is not a proposed Wilson model or evidence of gaplessness; it demonstrates an exact information obstruction to paying a source-excited endpoint using its unmarked occupancy. At `ω=c/L` the order-one retained-weight example is again allowed; no positive infrared power follows even at ultra-soft resolution.

The lower-endpoint comparison is unchanged by any decoupled spectator, with `P` lifted by the spectator free packet and `Q` locally tensored: `B` acquires the spectator `ρ_sp^(1/4)` and `S_I` the spectator `ρ_sp^(1/2)`, because a diagonal spectator index has zero Bohr difference. This explicitly checks the gapped-extensive objection, without assuming factorization of actual Wilson dynamics. Maxwell, log-soft spectra, hidden states, signed magnetic cycles and surviving neutral propagation are not excluded. The next genuinely new input must control the actual source-excited high endpoint and the surviving neutral/exterior source, not repeat an unmarked absolute occupancy argument. A source-local qualification of the adjacent-pair norm at the required limit order is also still needed.

[Fixture](verify-native-hard-bohr-lower-cut.mjs): 1,470 exact complex-integer triangle norm bounds, 24,990 exact Gram identities, 1,470 exact band bounds and 7,350 exact degeneracy checks; 73,480 same-period floating coefficient identities, 7,401 norm/adjacent-pair comparisons, 21 higher-endpoint counterchecks, and 60 spectator invariance checks. The finite floating checks use explicit tolerances; the operator proof, not numerical results, establishes the bound. No separate mathematical referee, publication or change to the frozen manuscript.
