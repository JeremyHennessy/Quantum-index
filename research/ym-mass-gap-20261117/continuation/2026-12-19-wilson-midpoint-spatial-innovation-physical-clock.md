# Spatial midpoint innovations in the original Wilson law pay a physical clock factor

December 19 UTC · Track A C/D1. This tests spatial changes to the retained endpoint identified in the [cold bridge obstruction](2026-12-19-wilson-bridge-endpoint-gradient-obstruction.md). Joint conditional resampling of each color of spatial links, in the true periodic compact Wilson law, detects only a clock-weighted part of a gauge-invariant one-slice observable. The bound is volume-uniform and improves quadratically below the finite-period frequency resolution. The directly retained conditional mean and the complete two-step stress insertion are not paid.

## Original periodic measure and a conditional experiment

Use a finite spatial lattice, original period \(N\ge4\), native time step \(h\), and the ordinary projected physical Wilson transfer \(T\) with strictly positive transfer eigenvalues \(e^{-h E_a}\) after vacuum normalization. Let \(F\) be any bounded real gauge-invariant function of a single time slice, used as a multiplication operator (not as an arbitrary two-step marked kernel). Write \(F_j=F(U_j)\) on the original path and pick \(1\le l\le N/2\). Condition on the full retained configurations at times \(-l,l\). For any stronger conditioning \(\mathcal H\) that includes those observations,
\[
 {\bf E}\operatorname{Var}(F_0\mid\mathcal H)
 \le {\bf E}\big[F_0-(F_{-l}+F_l)/2\big]^2 .
\]
The inequality is the conditional mean's least-square optimality; no forward transition approximation, time reflection of the signed source, or discarded external covariance is invoked.

For a concrete interacting experiment, take a color of spatial links at time zero with no two in a common spatial plaquette. Retain all other spatial links at time zero, all other time slices, and the temporal links (in particular the two adjacent layers). In the **original gauge-invariant Wilson integral before integrating temporal links**, this conditional law on the active links factors into one-link Haar densities: each retained temporal plaquette contains at most one active link, as does each spatial plaquette by construction. The surrounding temporal links are conditioned, not set to identity or estimated by heat extremes. Plaquettes and couplings may retain their actual nonflat fields. The factorization says nothing about the law of the retained variables. On an ordinary cubic spatial mesh with four distinct links per plaquette, greedy coloring uses at most 13 colors (at most 12 conflicting links per link). For each color the entire conditional variance of the joint change satisfies the inequality, including higher-order product terms. In particular the mutually orthogonal one-active-link projections after subtracting the conditional mean have summed squared norms at most this same variance within the color. Do not replace these first-order projections by summing the full single-link residuals, which repeatedly counts joint effects.

## Exact physical clock debit, all warm energies included

Set \(c_j={\bf E}F_0F_j=\operatorname{Tr}(T^{N-j} F T^j F)/\operatorname{Tr}(T^N)\) by the native transfer representation. Gauge invariance of the scalar insertions is essential for using the physical trace; conditioning above uses the full path law and does not identify any update eigenvalue with a physical energy. The right side is \(3c_0/2-2c_l+c_{2l}/2\), without subtracting or estimating any contact term for this multiplication observable. Equal-energy blocks cancel exactly. For each pair \(E_b>E_a\), set \(r=e^{-h(E_b-E_a)}\), \(u=r^l\), \(v=r^{N-2l}\). Divide the pair contribution by the **forward** weight \(e^{-Nh E_a}|F_{ab}|^2/\operatorname{Tr}(T^N)\). The result is
\[
 B_{N,l}(r)
 =\tfrac32(1+r^N)-2(r^l+r^{N-l})+\tfrac12(r^{2l}+r^{N-2l})
 =\tfrac12(1-u)(3-u)(1-v)+2(1-u)^2 v.
\]
The second representation retains all signs and is nonnegative term by term. Directly,
\[
 B_{N,l}(r)\le \tfrac72(1-r^l)\min\{1,N(1-r)\}.
\]
Indeed \(1-r^j\le\min(1,j(1-r))\), both for \(j=N-2l\) and for \(j=l\). For \(l=1,\ N\ge4\), the first term also bounds \(B_{N,1}\) below by an absolute constant times \((1-r)\min(1,N(1-r))\), using \(1-r^j\ge(1-e^{-1})\min(1,j(1-r))\) and \(N-2\ge N/2\). This is a comparison of the **predictor cost**, not a lower bound on each colored conditional variance. In particular the physical clock supplies one power at resolved low frequency and two below period resolution (the latter with coefficient proportional to \(N\)). No KMS division, energy cutoff or removal of nearly equal warm energies is used. By summing over the finite colors the total colored innovation cost has the same estimate up to their count.

This applies at fixed regulator to the actual cold bandpass endpoint function \(g=f/\phi\) from the prior calculation, inserted as \(F=g\) in the original periodic law, with its exact normalization left unchanged. At finite period its matrix elements \(g_{ab}\) need **not** coincide with those of the complete native two-step mark. Do not use the estimate to bound the original warm inverse fifth or exchange the cold, volume and refinement limits. Even in the cold order it bounds the size detected by local resampling, not the norm dominated by the retained part.

## A quadratic gapless control and the missing term

In a stationary unit-variance Gaussian oscillator (one normalized transverse Maxwell mode at finite regulator), let \(r\) denote the one-step eigenvalue of its linear coordinate. Given its two neighbors the midpoint Gaussian has variance \(s=(1-r^2)/(1+r^2)\), by a two-by-two covariance inversion. For the normalized centered square \(F=(Y^2-1)/\sqrt2\), a positive two-quantum observable, its mean conditional variance equals \(2s(1-s)+s^2\): the first contribution is from the conditional mean times the centered Gaussian increment, the second from the centered square of the increment. Relative to the physical clock \(1-r^2\) of that quadratic state, the ratio lies between 1 and 2. Thus a claim that two-sided conditioning alone yields a strictly stronger **resolved** clock power fails even for a quadratic neutral observable. This is a comparison mechanism, not the full spatial Maxwell source; the full [transverse rest benchmark](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) still has unsummable inverse-fifth weight. Log-soft and hidden-state controls remain; a locally quiet conditional response says nothing about the correlated neutral exterior or the physical common gap. Factorization includes rare and nonflat conditional fields, but there is no claim of source-normalized relative control of their retained means.

**Decision:** stop estimating the endpoint through colored resampling alone. Its weighted innovation is paid at original period, but the absolute retained coherent conditional mean remains. A useful next bound must control that mean or prove a separate source-sensitive relation to detected innovations; assuming ordinary tensorization at the physical scale would beg the question. Preserve the native marked-vs-multiplication distinction in any transfer.

[Exact fixture](verify-wilson-midpoint-spatial-innovation-2026-12-19.mjs) checks 46,081 rational identities and inequalities, including time separations, coincident endpoints at half-period and the Gaussian quadratic check. These verify the algebra and scope of the comparator, not interacting infrared decay.
