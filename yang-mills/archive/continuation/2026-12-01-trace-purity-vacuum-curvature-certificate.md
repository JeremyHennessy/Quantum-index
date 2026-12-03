# A partition-function certificate for extracting the vacuum curvature matrix

The [momentum-resolved Bohr bound](2026-12-01-nonzero-momentum-thermal-bohr-bound.md) needs a lattice energy-momentum floor to work at fixed nonzero momentum. This is an alternative finite-regulator certificate, not assuming a dispersion cone or an a-priori uniform spectral gap. It uses a measurable trace ratio and gives an observable-specific matrix error using only separated baselines.

Fix the actual ordinary physical Wilson transfer T on one spatial regulator and write \(U=T/\Lambda\) with unique top eigenvalue normalized to 1, vacuum index 0. Periods P below are integer transfer lengths (or their associated physical lengths if the transfer energy is expressed in physical units). Write \(Z_P=\operatorname{Tr}U^P\). For \(P_0\) such that the traces exist define the **unshifted** ratio
\[
r=\frac{\operatorname{Tr}T^{2P_0}}{(\operatorname{Tr}T^{P_0})^2}
 =\frac{Z_{2P_0}}{Z_{P_0}^2}.
\]
Thus no value of \(\Lambda\) is needed to compute r. Use the identical physical transfer space in all traces; changing the projection or summing different twisted sectors in one trace invalidates the test.

## From purity to an explicit excited weight

Let \(p_i=U_i^{P_0}/Z_{P_0}\) be the thermal eigenvalue probabilities at \(P_0\), ordered with \(p_0\) largest. Then \(r=\sum_i p_i^2\le p_0\), and also \(r\le p_0^2+(1-p_0)^2\) by grouping all nonvacuum weights. If \(r>1/2\), the correct branch of the quadratic gives
\[
p_0\ge \tfrac12(1+\sqrt{2r-1}),\qquad
Z_{P_0}-1\le b(r):=\frac{1-\sqrt{2r-1}}{1+\sqrt{2r-1}}.
\]
In particular \(Z_{2P_0}-1\le (Z_{P_0}-1)^2\le b(r)^2\), by positivity of all weights. This certificate is finite-volume and does not presuppose a value of the first gap. Purity is not by itself a uniform-in-cutoff estimate: it must be verified at each chosen period along the scaling sequence.

## A separated two-channel matrix sandwich

Use exactly the same reflection-matched source windows at \(P_0,2P_0\); take a fixed admissible separated lag t and fixed differences \(\Delta\), with both arcs beyond the support margins in the smaller period. Write \(H_P(t)\) for the positive two-channel time-curvature matrix as in the [pinned density pencil](2026-12-01-pinned-density-two-channel-pencil.md); the spectral contribution of states \(i,j\) has weight \(U_i^{P-t}U_j^t\) times its positive curvature multiplier and marked matrix-element outer product. Time intervals represent transfer lengths outside the windows with their same fixed offsets included in the operators. For a fixed lag, moving \(P_0\) to \(2P_0\) multiplies each unnormalized contribution by \(U_i^{P_0}\). The contribution from \(i=0\) is unchanged and is exactly the vacuum curvature \(H_{\rm vac}(t)\) of these insertions; all other rows carry \(U_i^{P_0}\le Z_{P_0}-1\le b(r)\). Therefore
\[
0\ \le\ Z_{2P_0}H_{2P_0}(t)-H_{\rm vac}(t)\
\le b(r)\,Z_{P_0}H_{P_0}(t)
\]
in matrix order. Eliminating the unknown ground-state normalization gives the directly checkable interval
\[
H_{2P_0}(t)-b(r)(1+b(r))H_{P_0}(t)
\ \le\ H_{\rm vac}(t)\
\le (1+b(r)^2)H_{2P_0}(t).
\]
The lower bound can be vacuous for a poorly resolved source direction. A positive lower calibration at t and a suitably small **matrix** error are necessary before propagating any ratio comparison. Importantly the error uses a separated covariance at the shorter period; it does not multiply the thermal trace defect by an arbitrary coincident operator norm of the source. It applies to every source mixture, including running combinations if the same cutoff and sources are used at both periods. Two hundred fifty-six finite positive trace/source fixtures checked the purity and sandwich bounds independently, with their matrix inequalities reduced to termwise positive spectral coefficients.

**Next test and limit.** One could now attempt to certify high purity along the actual fixed-physical-volume Wilson scaling sequence, or use a source-weighted trace test if total purity is too pessimistic. Wrapping control by choosing a period large enough separately at each finite cutoff is possible, but no uniform rate or equality with a particular pinned order of limits follows. High purity could also require very long periods in a gapped theory with growing volume. This certificate distinguishes vacuum correlations from thermal Bohr rows; it does not bound vacuum decay and proves no physical mass gap.
