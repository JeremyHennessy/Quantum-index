# Actual coarse cut data have a separated-source norm on a buffered bare half

2026-12-02 UTC. This establishes a terminal-depth-uniform temporal-norm reduction for a cut-only part of the stopped posterior. It does not supply the full normalized stress-trace decay bound.

## Exact random support of the nonlinear finite Wilson chain

Use the pinned [StepData local frame, prediction, likelihood and left noise](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L78). For each step, conditional on the fine configuration, draw independent site tags from their normalized frame masses, then conditional on those draw independent bond tags from their normalized predictor masses, and then draw the independent central link noises. This samples the exact likelihood product and compact kernel. Each random draw can be generated from an independent seed; the local arguments of each conditional distribution are kept, including when fallback is used. The sampling does not assume that the coarse field itself has independent links.

For a fixed collection of coarse links at output m, the bare and random-seed dependence is contained in their deterministic backward ancestry. Include both endpoint patches, every admissible tag route, and the straight connector. A stage j→j+1 displacement in physical coordinates is at most \(C a_j(J(j+1)+5)\), since \(H_j\asymp L_j(J(j+1)+5)\) in units \(a_{j+1}=a_j/L_j\). Summing over all finer stages,
\[
  R_m^{\rm halo}\le C\sum_{j=m}^{N-1}a_j(J(j+1)+5)
                 \le C' a_m(J(m+1)+5).
\]
Here \(L_j\ge3\) and the native stage indices grow by at most one per step. This is a causal support statement through arbitrarily large N at fixed m, not a mixing estimate. Choose an embedded period large enough for the padded regions in the time direction.

## Actual bare Markov split and separated normalization

For definiteness use an even periodic time side, with two spatial link slices \(B\) fixed by a site reflection \(\vartheta\) at antipodal times. The ordinary Wilson action with nearest-slice temporal plaquettes splits into the two half actions conditional on all spatial links on those two cuts; the plaquettes lying on cuts can be assigned by halves. Haar integration is a product on the remaining links. Thus the two open halves are conditionally independent given B; it is essential not to condition on just one cut in this periodic geometry. Work with a real fine source F, centered by its finite-law mean and with known support strictly in one half, with positive physical clearance from the cut. Reflection preserves the bare law, maps F to the opposite half and fixes B, so
\[
 \|E[F\mid B]\|_2^2=E[F\,\vartheta F].
\]
This is the actual separated reflected correlation in F's chosen source normalization.

Select a coarse cut-only statistic S observable from \(X_m\), all of whose ancestral links lie in the **opposite closed bare half**. The preceding halo bound is sufficient with a temporal margin larger than \(R_m^{\rm halo}\). The conditional seeds used on its ancestry are independent of the bare fields. Hence the true joint law has the Markov separation \(F\longleftrightarrow B\longleftrightarrow S\), even though S need not be a function of B. Jensen gives
\[
 E[F\mid S]=E[E[F\mid B]\mid S],\qquad
 \|E[F\mid S]\|_2^2\le E[F\,\vartheta F].
\]
This replaces a coincident norm by a separated norm for this **actual coarse statistic**, uniformly in terminal depth whenever the right side is itself bounded in the matched source normalization. For two markers on the same source half, or a signed spatial translation difference supported there, apply the same contraction to each and Cauchy–Schwarz. No increase in physical spatial separation appears from projection alone.

## Exactly what remains of the stopped covariance

For the actual normalized stopped fields \(f_m=E[F\mid X_m]\), \(g_m=E[G\mid X_m]\), let P be conditional expectation onto \(\sigma(S)\). Their covariance (for centered markers) decomposes as
\[
 \langle f_m,g_m\rangle
   =\langle P f_m,P g_m\rangle+
      \langle (1-P)f_m,(1-P)g_m\rangle .
\]
The two cross terms are zero by orthogonality. The separated bound above handles norms of the first components, since \(P f_m=E[F\mid S]\) by tower. It does not estimate either the cross correlation of those components at large spatial distance or the residual from observing the **full** stopped field. In particular full \(X_m\) observes links whose ancestry straddles the separating cuts and does not satisfy this Markov statement. The normalized posterior innovations and the signed forced-sector ratio are also still present.

The bare support and matched separated reflected norm must be checked independently for the complete pinned trace marker, rather than inferred from its continuum label. This is a sufficient cut-local option, not a proclamation of support/normalization for that label. It applies to massless comparators and does not remove their soft spectra, coherent curvature, surviving neutral channels, hidden low-energy spectral weight or relative-error issues. No third moment, physical gap, or mass-gap result follows. Independent internal review checked the tag locality, temporal buffer, positivity and residual split.

The [finite fixture](2026-12-02-buffered-cut-and-noise-tilt-fixture.mjs) checks the separated cut norm, data-processing contraction and nonzero residual in a positive finite-state analogue.
