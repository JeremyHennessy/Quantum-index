# Original-period small energy differences for staggered signed Wilson corridors

December 9 UTC · Track A C/D1. The [previous staggered endpoint estimate](2026-12-09-wilson-staggered-endpoint-physical-band.md) controlled the low absolute energy projection of a fixed-filler **state** in an open arc. It did not count transitions between two highly excited states. Here both insertions are **multiplication operators** on slices of the actual periodic Wilson law. A positive spectral comparison bounds every near-degenerate pair in the original thermal period, with the product of the two staggered endpoint errors and no maximum common energy. The price is the same explicit restricted corridor family; this is not a bound on the whole native stress insertion.

## 1. Actual law with original thermal period

Use the [positive physical Wilson transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf), \(A=T/\|T\|\), \(Z_N=\operatorname{Tr}A^N\), \(N\ge4\), with energy eigenvalues \(E_m=-a_t^{-1}\log\lambda_m\) on positive transfer support. Use the same bounded nonnegative gauge-invariant filler \(H\), simple spatial loop \(\gamma\) and internal straight segment of fixed positive physical length as before. The filler at each insertion avoids the marked links in its slice. \(F_f\) multiplies by \(H f(U_\gamma)\); complex or real class polynomials \(f\) are allowed. Define the input norm by normalized SU(2) Haar. Bounded functions suffice initially; completion in this norm follows from the one-mark second-moment comparison below.

For physical clocks \(1\le s<N\) use
\[
 C_s(F_f)=Z_N^{-1}\operatorname{Tr}(A^{N-s}F_f^\ast A^s F_f)
 =Z_N^{-1}\sum_{m,n}\lambda_m^{N-s}\lambda_n^s |\langle n,F_f m\rangle|^2 .
\]
\(C_s(H)\) is the partition-normalized genuine two-filler expectation, nonnegative. If this baseline vanishes, the bounded-\(f\) estimate holds trivially, then passes to the completed class-function space. Otherwise tilt the actual cyclic Wilson configuration by the product \(H_0H_s\) and normalize by its actual mean. The cyclic arcs, including the wrap, and all unaffected links are unchanged. When \(s=1\) **or \(N-s=1\)**, stagger the marks by opposite parities along the endpoint segments. No temporal plaquette includes two such marked links since a temporal plaquette needs the same oriented spatial link on adjacent slices; the geometric check includes the last-layer wrap. All nonadjacent endpoints can use the same segment on both slices. Spatial plaquettes hit at most one selected straight edge. At each endpoint there are \(k_i\gtrsim a^{-1}\) active edges, where \(a\) is the spatial mesh.

Condition on all other links, including the tilted filler data. Each selected link has an independent one-link Wilson law with staple at most \(6\beta\). By the [actual corridor comparison](2026-12-08-wilson-macroscopic-corridor-singlet-replacement.md#1-actual-conditional-holonomy-law), using the [SU(2) Bessel integral](https://dlmf.nist.gov/10.32.E2), each endpoint holonomy has conditional relative Haar error \(\epsilon_i=\sum_{n\ge1}(n+1)^2 e^{-cnk_i/(1+6\beta)}\). The two holonomies use disjoint active variables. Conditional independence does not assert that retained exteriors, or their means, are independent. Subtracting exactly the Haar mean \(\bar f=\int f\,dg\), conditional expectation at each separate endpoint is bounded by \(\epsilon_i\|f-\bar f\|_2\). Averaging the product over that same correlated tilted exterior gives
\[
 0\le C_s(F_f-\bar f H)
      \le C_s(H)\epsilon_0\epsilon_s\,\|f-\bar f\|_2^2.             \tag{1}
\]
The reference is the original partition \(Z_N\), not the partition of a modified lattice. There is no term-by-term triangle inequality on the internal signed character expansion of \(f\).

## 2. Lift to energy differences without discarding high common energies

For a nonnegative bounded spectral filter \(w\) supported on \(0<\omega\le\Omega\), define
\[
 {\cal W}_w(F)=Z_N^{-1}
  \sum_{0<E_n-E_m\le\Omega}w(E_n-E_m)\lambda_m^N|\langle n,Fm\rangle|^2 .
\]
On every forward pair in this **original** period,
\(\lambda_m^N=e^{sa_t(E_n-E_m)}\lambda_m^{N-s}\lambda_n^s\). Thus (1) proves
\[
  {\cal W}_w(F_f-\bar f H)
  \le \|w\|_\infty e^{sa_t\Omega}\,
       C_s(H)\epsilon_0\epsilon_s\,\|f-\bar f\|_2^2.             \tag{2}
\]
The proof uses no cutoff on \(E_m\) or \(E_n\) individually. The reverse inequality for comparison of norms is the Hilbert-space reverse triangle inequality:
\[
 \left|\sqrt{{\cal W}_w(F_f)}-|\bar f|\sqrt{{\cal W}_w(H)}\right|
 \le \sqrt{{\cal W}_w(F_f-\bar f H)}.
\]
Consequently the entire operator from class-function coefficients to the weighted forward spectral array is within the square-root right side of (2) in operator norm of the rank-at-most-one map \(f\mapsto\bar f\,{\cal W}_w^{1/2}[H]\), where \({\cal W}_w^{1/2}[H]\) denotes the weighted matrix-element array, not its scalar norm. No claim is made that this error is small **relative to a potentially zero measured window** of \(H\). The exact neutral filler is explicitly retained.

The norm scale can also be the original physical thermal second moment. For real \(H\), weighted arithmetic–geometric mean of \(\lambda_m^{N-s}\lambda_n^s\) and symmetry of \(|H_{nm}|^2\) give \(C_s(H)\le C_0(H)=Z_N^{-1}\operatorname{Tr}(A^N H^2)\). The one-slice tilted measure with \(H^2\) has the same corridor estimate \(\epsilon_{\rm slice}\), using all adjacent time staples. Therefore
\[
 (1-\epsilon_{\rm slice})\,C_0(H)\|f-\bar f\|_2^2
 \le Z_N^{-1}\operatorname{Tr}\!\big(A^N|F_f-\bar fH|^2\big).
\]
When \(\epsilon_{\rm slice}<1\) this converts (2) to a relative bound in the true thermal norm of the centered packet, with factor
\(\|w\|_\infty e^{sa_t\Omega}\epsilon_0\epsilon_s/(1-\epsilon_{\rm slice})\).
It is independent of character degree and spatial volume. Choosing \(s=1\) with staggered support pays only one time step in the exponential while retaining the full original large thermal period. Fixed physical cutoffs and logarithmic running \(\beta=O(\log(1/a))\) give errors smaller than every spatial mesh power relative to this norm, without discarding common thermal energies. Removing a singular inverse-frequency cutoff does not follow: the displayed coefficient need not improve as \(\Omega\downarrow0\) at a fixed regulator.

## 3. Scope and controls

The previous [off-cut antipodal estimate](2026-12-08-native-antipodal-guard-forward-bohr-bound.md) already kept all common energies for an admitted exceptional guard in a four-source bound. This result is distinct: an entire signed slice-multiplier corridor family is treated directly, with the product of two errors, a physical same-period second moment and an explicit unchanged mean. It does not apply to a multi-step nonmultiplicative native insertion with unknown overlap or to arbitrary fillers before identifying such a decomposition. All common-energy differences are included **for the stated family**, not the untouched stress trace. The retained scalar/neutral operator \(H\) still needs an actual source-specific bound. The exact sign of the earlier three-seam triangle neither follows from nor contradicts this estimate.

A hidden tensor spectator with transfer spectrum \(1,e^{-a_t\eta}\) changes arbitrarily small physical transition differences as \(\eta\to0\), yet cancels in every normalized bound for \(F\otimes I\). Its own off-diagonal probe carries positive forward weight. This explicitly blocks inference of a global gap from (2). Shared active loops invalidate conditional independence; edge reuse around the period must be accounted for before invoking a product error. No continuum, open-set stress, inverse-moment, or manuscript gate is changed.

[Exact checks](verify-wilson-staggered-original-period-bohr.mjs) cover 39 periodic geometric pages with 850,176 faces, 18 unstaggered short-arc counterchecks including wraps, 8,575 exact original-trace identities and thermal-moment inequalities, 25,725 forward comparisons in a positive four-state transfer, and 240 literal tensor hidden-state sums. These checks support the geometry and algebra; they are not Monte Carlo or independent physical referee review.
