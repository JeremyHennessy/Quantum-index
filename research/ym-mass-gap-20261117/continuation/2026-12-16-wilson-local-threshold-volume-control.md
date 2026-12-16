# A collective Gibbs-selection counterexample to an isolated-band volume upgrade

December 16 UTC · Track A C/D1 · base b56e9c716380651ea2c6dda2b2ca5e4c6b093694. This is an auxiliary nonlocal gauge-invariant Hamiltonian on the **actual physical SU(2) Gauss Hilbert space**, not the Wilson interaction. It tests what follows from the bare polymer estimates, scalar energy form and exact vacuum/first-two-band transport alone.

**Result.** For every fixed sufficiently small \(0<\epsilon<1/100\), a translation-covariant, temperature-independent family \(G\) has \((1-\epsilon)K\le G\le K\), exactly the same vacuum and complete 6- and 9-unit isolated bands as \(K\), and the same positive bare Gauss reference. Nevertheless its local Gibbs active-threshold probability satisfies, in the order large periodic box first, then \(B\to\infty\),
\[
 \liminf_{L\to\infty}\langle 1_{\{K_{B_R(x)}\ge9\}}\rangle_{G,B,L}
 \ \ge\ \frac{\epsilon}{64\,\ell^3}\exp[-B(1-\epsilon)(6+3\epsilon)].
\]
Here \(\ell\) is a fixed, sufficiently large even tile side, \(L\) runs through its multiples, and the fixed source ball fits one translated candidate hexagon. Because \((1-\epsilon)(6+3\epsilon)=6-3\epsilon-3\epsilon^2<6\), replacing the volume prefactor in the [dilute result](2026-12-16-wilson-local-threshold-dilute.md) by a universal constant is not an implication of those inputs. This example has a strictly positive vacuum gap.

## 1. Full Gauss-space construction, including translations

Choose separated interior supports in each tile for one fundamental square and one fundamental hexagon. At each tile allow vacuum, that normalized square spin network, or that normalized hexagon spin network, not both. The paths are closed and carry spin one-half. Every occupied vertex has the one-dimensional invariant pairing of the two strands, so these products, up to phases, are individual basis vectors of the full gauge-invariant link-label/intertwiner basis. Distinct label configurations are orthogonal. The bare energies are \(6\) and \(9\). The same is true for each translate of the tiling. Let \(n=(L/\ell)^3\), \(k\) be occupied tile count and \(m\) the number of hexagons. A vector is admitted if some translated tiling represents it with \(m\ge\lceil\epsilon k\rceil\) and \(m\ge2\). The projectors for different representations of the tiling commute: they are projections onto sets of link-label vectors with unique nontrivial intertwiner, also when the sets coincide in part. Take their union projection \(Q\), not their sum. There are at most \(\ell^3\) translated tilings. Define \(G=(1-\epsilon Q)K\) on the domain of \(K\); it is self-adjoint and gauge invariant with unchanged heat-trace finiteness and is invariant under all lattice translations. The family \(G_s=(1-sQ)K\), \(s\le\epsilon\), transports the three low bands by the identity. In fact \(K\ge18\) on \(Q\), whereas outside \(Q\) energies are unchanged. No high level can enter the low bands. This family is **not** a finite-range or quasilocal magnetic perturbation of the Wilson Hamiltonian; the activation predicate needs the entire configuration.

## 2. Pressure and the anchored heavy density

Put \(c=1-\epsilon\), \(E=c(6+3\epsilon)\), \(z=e^{-BE}\). On each tile-admitted vector \(G=c(6k+3m)\ge Ek\). For a lower bound on the full partition function \(Z_G\), use a single tiling and, for each occupied set of size \(k\ge k_0=\lceil2/\epsilon\rceil\), use just **one** assignment of \(m=\lceil\epsilon k\rceil\) hexagons. Its energy is at most \(Ek+3c\), so
\[
 Z_G\ge e^{-3Bc}\sum_{k\ge k_0}\binom nk z^k .
\]
At each fixed \(B>0\), the resulting lower pressure per tile is \(\log(1+z)\), since the removed lower tail is only polynomial in \(n\). No increasingly small-\(z\) uniform binomial asymptotic was used.

All configurations outside \(Q\) contribute at most the full bare trace. The positive polymer estimate gives \(\log Z_K/n\le C\ell^3e^{-6B}\) for large \(B\). Since \(E<6\), for large \(B\) this pressure is strictly less than \(\log(1+z)\). Among admitted configurations discard those with **no** eligible tiling having \(k\ge\delta zn\), with \(\delta=1/64\). An upper bound on their trace permits all tilings, bins each \(k\) by \(\binom nk\), and counts at most \(2^k\) possible labels. Thus it is at most
\[
 \ell^3\sum_{k\le\delta zn}\binom nk(2z)^k
 \le \ell^3(n+1)\exp[n\delta z\log(2e/\delta)] .
\]
For \(k>0\), use \(\binom nk\le(en/k)^k\) and monotonicity of \(u\log(2ez/u)\) for \(0<u<2z\); \(k=0\) is bounded by 1. Here \(\delta\log(2e/\delta)<1/4\), whereas \(\log(1+z)\ge z/2\) when \(z\le1\). Therefore the true \(G\)-Gibbs probability of having an admitted tiling with \(k\ge\delta zn\) tends to one at each sufficiently large fixed \(B\). This argument counts a bad union only from above and a good single tiling only from below, so multiple descriptions cannot invalidate either estimate.

For each such vector at least \(\epsilon\delta zn\) distinct sites have a full marked hexagon in their source ball (take its translated fixed reference site in each occupied heavy tile). Hence \(\sum_x1_{\{K_{B_R(x)}\ge9\}}\ge\epsilon\delta zn\) on those vectors. Other occupied links only add nonnegative kinetic energy. Translation invariance converts the average to the single fixed-ball expectation, giving the announced lower bound. No assertion on a nonzero signed-source matrix element follows from this diagonal event.

## 3. Consequence and pivot

This control preserves all Gauss sectors, the exact sort of low-band exclusion used in the prior dilute proof, and a positive uniform vacuum gap. It fails the sought local bound by a correlated selection of excited exterior configurations, not by hidden vacuum degeneracy, using a different thermal period, going massless, or assigning electric labels to interacting Wilson energies. Even the interacting comparison rate \(9(1-\epsilon)\) exceeds the counterexample's \(E\) by \(3(1-\epsilon)^2>0\). Thus no inferred Gibbs pair probability, termwise min–max, or scalar global pressure argument using only those hypotheses can pay the remaining local pair budget. **The explicit nonlocal \(Q\) is a limitation:** this does not rule out use of Wilson spatial locality and actual linked magnetic matrix elements. No claim is made about Maxwell, the physically normalized trace, the inverse-5/2 moment or the continuum gap.

A next genuinely different mechanism is an anchored low-temperature imaginary-time contour estimate for the actual magnetic interaction, with the active mark as an attachment. [Datta–Fernández–Fröhlich, primary paper](https://web.ma.utexas.edu/mp_arc-bin/mpa?yn=95-228) uses Duhamel contours for small quantum perturbations of classical lattice systems. This suggests testing a local connected expansion, not applying that theorem verbatim: the infinite link representation spectrum, Gauss-intertwiner constraint, actual vacuum dressing, and signed normalized source still need their own absolute deletion/attachment estimates. The first test should be whether unmarked far-away histories cancel in the marked ratio without discarding winding or changing the original period.

[Fixture](verify-wilson-local-threshold-volume-control-2026-12-16.mjs) compares ternary enumeration against exact multiplicity counting and checks two competing pressure exponents. The proof above gives the thermodynamic limit; the finite fixture is not Wilson data or external review.
