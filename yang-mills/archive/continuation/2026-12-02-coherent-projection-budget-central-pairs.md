# The central-noise pair has an exact coherent-projection energy budget

2026-12-02 UTC. This qualifies the first fluctuation input to the [physical high-pass step](2026-12-02-guarded-physical-high-pass-contraction.md) and separates coherent energy created by the predictor from that created by fresh noise. It is not a closure across random gauges or all blocking stages.

## Initial matched differences have small coherent means in fixed coordinates

Condition on the actual earlier predictor Q and choose the input gauge before sampling the compared noises. Couple independent edgewise pairs \((W_e,\widetilde W_e)\) of the original and [capped central law](2026-12-02-positive-capped-character-matched-noise.md) with identical fundamental moment; maximal coupling may be used. For an edge the raw quaternion difference is \(\Delta_e=(W_e-\widetilde W_e)Q_e\). The common mean \(E W_e=E\widetilde W_e=r\,1\) implies \(E[\Delta_e\mid Q]=0\), and these differences are independent across edges conditional on Q even though the components of the predictor need not be independent. No independence within an individual pair is assumed. If P is a fixed real orthogonal projection on positions, acting as identity on quaternion coordinates, then
\[
 E[\|P\Delta\|_{\ell^2}^2\mid Q]
     =\sum_e P_{ee}E[|\Delta_e|^2\mid Q].
\]
For the aligned mean on complete \(L^4\) cells, separately in each edge direction, \(P_{ee}=L^{-4}\). Thus the coherent fraction of expected counting or physical energy at this input is exactly \(L^{-4}\), not a raw sparse-count argument. More generally add \(\|P E[\Delta\mid Q]\|^2\) on the right and replace each second moment by a variance. Centering would fail for an unmatched cap-to-identity law.

If the selected deterministic charts are quiet for both fields at this step, the [nonlinear high-pass bound](2026-12-02-guarded-physical-high-pass-contraction.md) transfers the fine differences. Even though the event depends on the two arrays, the expected squared **guarded contribution** is bounded by the unconditional fine moments just computed: on that event square the two-term inequality and drop its indicator on the nonnegative upper. In physical units this supplies
\[
 E[\|\Delta_{\rm out}\|_{\rm phys}^2{\bf1}_{\rm guarded}\mid Q]
 \le C\big(L^{-4}+J^{-1}+\delta^2(J+5)^2\big)
                 E[\|\Delta\|_{\rm phys}^2\mid Q].
\]
This does not condition the independent-noise calculation on the guard. It also gives no bound on the complementary contribution.

## Fresh common noise adds an explicit diagonal projection term

When two output predictors have been compared in their chosen aligned output gauges, write \(d'_e\) for their quaternion differences, now fixed conditional on those data. Draw common fresh independent central noises \(V_e\) in these gauges; each chain has its original conditional law. Set \(Y_e=V_e d'_e\), and let \(r_{\rm out}1=E V_e\). Quaternion multiplication gives \(|Y_e|=|d'_e|\). For any real position projection P chosen before this final array,
\[
 E[\|P Y\|_{\ell^2}^2\mid d',P]
 =r_{\rm out}^2\|P d'\|_{\ell^2}^2+
   (1-r_{\rm out}^2)\sum_e P_{ee}|d'_e|^2 .
\]
Indeed off-diagonal terms factor through the means \(r_{\rm out}d'_e\), while diagonal terms have the exact isometric norm. For cells of side \(L_{\rm next}\) the injected coherent energy has coefficient \((1-r_{\rm out}^2)L_{\rm next}^{-4}\), and \(1-r_{\rm out}^2=O(\lambda_{\rm out}^{-1})\) from the actual compact law. This is smaller than paying all direct noise into coherent modes. It does not show that the deterministic nonlinear predictor's \(P d'\) is small. A subsequent gauge choice or projection depending on the fresh noises invalidates this fixed-coordinate formula unless separately controlled.

Thus the independent central injection and matching are not the missing source of coherent leakage in this guarded comparison. One must still bound the predictor-created coherent part, dynamic gauge changes and weighted chart escapes through arbitrary depth. The actual physically normalized stress marker and signed forced contributions are not identified with these raw link errors. No physical separation, interacting suppression, or mass-gap conclusion follows. Independent internal review checked conditional centering and the exact projection identities.

The [fixture](2026-12-02-coherent-projector-and-maxwell-radial-fixture.mjs) checks the central common-noise diagonal identity exactly on a finite orientation design.
