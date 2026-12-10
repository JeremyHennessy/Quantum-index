# The four winding commutators remove the midpoint coupling-to-volume restriction

December 10, 2026 UTC · Track B, additive extension of frozen Theorem 2; Track A benefit is limited to rare high-action cost · exact base 2d5c3f4ff54ea6a75b4442405377e2ea306fd01b. The frozen manuscript and readiness B are unchanged.

**Theorem.** On every nonaliasing rectangular periodic four-dimensional lattice, with SU(2), product probability Haar and the original isotropic Wilson cost \(S=\sum_p(1-\operatorname{ReTr}(U_p)/2)\), let \(Z(b)=\int e^{-bS}\). There is a numerical \(C\), independent of all four side lengths and \(b\ge1\), with
\[
 \log[Z(b/2)/Z(b)]\le C V .
\]
Here \(V\) is the number of spacetime sites. This replaces the [previous finite-regulator improvement](PERIODIC-SEAM-COORDINATE-PRIORITY-2026-12-10.md) \(CV+6\log b\) and **removes** the coupling-to-volume condition from the site-dissemination step of the prescribed midpoint proof, not merely changes its coefficient. The previously required reflection/tiling geometry and positive-root bridge assumptions remain. No physically normalized stress or mass-gap bound follows.

## 1. Both upper and lower bounds must price the same winding obstruction

Use the exact rooted tree and periodic seam coordinates of the [prior lemma](PERIODIC-SEAM-COORDINATE-PRIORITY-2026-12-10.md#1-periodic-gauge-and-genuine-seam-coordinates). In particular the tree has no wrap edge. For each coordinate direction \(i\), its path from the root uses identity tree links for the \(L_i-1\) ordinary steps and then one retained wrap link \(g_i\). Thus the four free Haar coordinates of that construction are the actual rooted windings \(g=(g_1,\ldots,g_4)\), not arbitrary fitted holonomies. The other \(m=3(V-1)\) coordinates are actual selected plaquette words, independent of one another and of the four windings under reference Haar. A one-plaquette cost is \(h(x)=1-\operatorname{ReTr}(x)/2\); in unit quaternions \(\|1-x\|^2=2h(x)\). Set
\[
 W(g)=\sum_{i<j} h(g_i g_j g_i^{-1}g_j^{-1}),\qquad A=\max_{i<j} L_i L_j,\qquad J(u)=\int e^{-u W(g)}\,dg .
\]

**Upper, actual periodic law.** For each pair \(i,j\), lift the root coordinate torus to its \(L_i\)-by-\(L_j\) rectangle on the universal cover. Its boundary word is exactly the commutator of the two windings by periodicity. Cancellation of shared edges expresses the boundary word as a product of the plaquette words conjugated by paths from the root. To see an explicit order: within a row multiply from right to left the plaquette words conjugated by the preceding bottom-path prefix; their internal vertical edges cancel. Stack the resulting row words from bottom to top, each conjugated by the preceding left-path prefix; the interior horizontal paths cancel. No adjective such as “small” or “typical” applies to this equality. The bi-invariant chord triangle and Cauchy–Schwarz imply
\[
 h([g_i,g_j])\le L_iL_j \sum_{p\in\mathrm{plane}(i,j)} h(U_p).
\]
The six selected planes have different orientations, so no face is charged twice in this sum, even when their links overlap. Thus \(S\ge W(g)/A\); also \(S\) dominates the sum \(S_*\) of the selected independent face costs. Use \(2S\ge S_*+W/A\) to retain both penalties, so with \(z(u)=\int e^{-u h(x)}dx\),
\[
 Z(b/2)\le z(b/4)^m J(b/(4A))\le e^{C V} b^{-3m/2}J(b/(4A)).
\]
The last inequality is the ordinary three-dimensional Haar small-ball estimate (also holds with an enlarged constant for \(1\le b\le4\)). It does not assume that anything is independent under interacting Wilson weights.

**Lower, same law, not a flat-background restriction in the statement.** With the four winding edges held at their actual arbitrary values \(g\), use a reference configuration assigning \(g_i\) to every wrapping edge of direction \(i\) and identity to all ordinary edges. This reference respects the fixed tree. Its only possibly costly faces cross two seams, and exactly \(V/(L_i L_j)\) of direction \(i,j\) have cost \(h([g_i,g_j])\). It need not be flat. Require each of the other \(m\) independent gauge-fixed **link** variables to lie within radius \(c/\sqrt b\) in chord distance of its reference value. Translation-invariant Haar assigns probability at least \(c_1^m b^{-3m/2}\) for each \(g\). A telescoping product and \((x+y)^2\le2x^2+2y^2\) bound the true action on this set by
\[
 b S\le C V+2b\sum_{i<j}\frac{V}{L_iL_j}h([g_i,g_j])\le C V+2bV W(g).
\]
We integrate **all** \(g\) with this price. Consequently \(Z(b)\ge e^{-CV}b^{-3m/2}J(2bV)\). Unlike the earlier product of balls at the identity, this lower bound does not thermally freeze all twelve winding coordinates.

## 2. Four SU(2) windings have a critical logarithm, on both sides

Write \(g_i=(x_i,v_i)\) with real scalar \(x_i\) and \(v_i\in\mathbb R^3\). Bi-invariance and \(g_i g_j-g_j g_i=(0,2v_i\times v_j)\) give the exact identity \(W(g)=2\sum_{i<j}|v_i\times v_j|^2\), not a small-field expansion. The pushforward of Haar to the three-ball has density proportional to \((1-|v|^2)^{-1/2}\), counting the two hemispheres. We prove
\[
 c(1+u)^{-3}\log(2+u)\ \le J(u)\ \le C(1+u)^{-3}\log(2+u) \quad (u\ge0).
\]

For the upper bound split by a largest vector, say \(v_1=rn\), and drop the pair terms not involving it. For \(r\le1/2\) the density of each of \(v_2,v_3,v_4\) is bounded and their radii are at most \(r\). Resolving \(v_j=t_j n+y_j\), their individual integral is bounded by \(Cr\min(r^2,(ur^2)^{-1})\). The radial density of \(v_1\) is \(O(r^2)\) here. The resulting integrand is bounded by \(Cr^{11}\min(1,(ur^4)^{-3})\). For large \(u\), split at \(u^{-1/4}\): the small region is \(O(u^{-3})\), the remaining integral is \(O(u^{-3}\log u)\). For \(r\ge1/2\) one may discard the radial caps on the other three vectors, integrate the longitudinal coordinate at fixed \(y\), and use
\[
 \int_{-\sqrt{1-|y|^2}}^{\sqrt{1-|y|^2}}\frac{dt}{\sqrt{1-|y|^2-t^2}}=\pi.
\]
The remaining two-dimensional Gaussian gives \(O(u^{-1})\) per vector; the outer \(v_1\) density is integrable. This handles the equatorial Haar singularity rather than calling its density bounded on the closed three-ball.

For the lower bound use \(u^{-1/4}\le r\le 1/4\), all directions \(n\), \(t_j\in[r/4,r/2]\), and \(|y_j|\le c_2/(\sqrt u\,r)\). In that region \(|y_j|\le c_2 r\). Every cross product, including pairs of smaller vectors, has magnitude \(\le C/\sqrt u\). The exponent is therefore bounded and the three tube volumes are jointly \(\gtrsim u^{-3} r^{-3}\). The \(v_1\) radial factor \(r^2 dr\) recovers \(u^{-3}\int dr/r\). The construction works for sufficiently large \(u\); both bounds extend to the finite remaining range because Haar is a probability measure and \(W\) is bounded. In particular the critical logarithm is genuine and occurs in both estimates, not a removable side effect of a sloppy Gaussian tube.

## 3. Cancel the coupling dependence, then apply the same midpoint machinery

The two comparisons use \(u_-=b/(4A)\), \(u_+=2bV\), with \(u_+\ge u_-\). The quotient of logarithms is at most one, and \((1+u_+)/(1+u_-)\le 8AV\). Hence
\[
 Z(b/2)/Z(b)\le e^{CV}\frac{J(u_-)}{J(u_+)}
 \le C e^{CV}(8AV)^3\le e^{C'V}.
\]
Since \(A\le V\), no aspect-ratio or growth-rate restriction survives. On each *fixed* torus the estimates also show two-sided order \(Z(b)\asymp_{\Lambda}b^{-(9V-3)/2}\log b\) as \(b\to\infty\), not the leading constant or a thermodynamic expansion. As a separate ordinary consequence, on equal-sided tori monotonicity of \(\mathbb E_b S\) and symmetry give \(b\,\mathbb E_b h(U_p)\le C''\) for every face and \(b\ge1\); this is not the coefficient \(3/4\) of the [different growing-volume equipartition proof](../2026-12-02-actual-wilson-equipartition-and-harmonic-mean.md).

Substitute the log-ratio estimate exactly where [frozen Appendix A §1](MIDPOINT-ACTION-PROOF-2026-12-03.md#1-uniform-marked-wilson-moment-at-unshifted-lattice-times) prices a fully disseminated site tilt by the original both-couplings-halved partition. On the admitted grids the tile count is proportional to \(V\), with constants fixed by the original geometry, so the cost per copy is now bounded independently of \(b,N,V\). All orientation and residue classes, exact tile/mark hypotheses, smaller tilt choices and interpolation remain as before. The valid [SU(2) root and same original-period overlapping-mark argument](REPEATED-MIDPOINT-DISSEMINATION-PRIORITY-2026-12-09.md) then yield their previous rare-field, same-period deletion and signed guarded-window estimates without this *one* coupling-to-volume hypothesis. No operator norm/low-band improvement is claimed: those parts did not spend this hypothesis. A positive uniformly normalized rare-field estimate does not pay the connected covariance of typical exterior means or physically normalized long-distance stress. It is compatible with the prescribed Maxwell, soft neutral, hidden-state, extensive, source-normalization and magnetic controls.

## 4. Primary-source priority and limits

- [Faria da Veiga and O’Carroll, Theorem 1 and proof of its periodic upper bound; Theorem 4, PDF pp. 28, 31, 33–36](https://arxiv.org/pdf/2205.07376#page=33) establish lattice stability and multireflection estimates with a periodic upper comparison that drops the added boundary interactions. Their stated pair of stability bounds does not give this coupling-unrestricted same-regulator ratio by cancellation. The product Haar and dissemination ingredients are prior. [Chatterjee, Theorems 2.1 and 2.3, Lemma 7.4](https://arxiv.org/pdf/1602.01222#page=4) gives much sharper leading free-energy formulas in the stated open-box setting. Neither identified implication supplies the six-plane charge on the original periodic measure.
- [Austing and Wheater, §3 and Appendix A, (A.3)–(A.4), PDF pp. 6, 13](https://arxiv.org/pdf/hep-th/0101071#page=13) already isolate the critical \(D=4\) SU(2) radial inverse first power for the **unbounded Lie-algebra** bosonic commutator integral. We do not claim originality for the quartic flat-direction exponent or the method of using a largest direction. The compact Haar estimate here includes the equatorial density, and we use it on both sides of a true Wilson ratio at potentially different arguments.
- [Bonzom and Smerlak, §III.C.3, (63)–(68), PDF pp. 16–17](https://arxiv.org/pdf/1008.1476#page=16) derive the commutator and common-axis description and treat central singularities on the minimal **two-dimensional** torus in their heat-kernel flat-spinfoam setting. This is close prior art for the geometry, not a shape-uniform four-dimensional Wilson partition ratio or physical marked transfer. The old non-Abelian boundary word identity is an ingredient, not the claimed extension.

**Disposition.** Nontrivial extension of the audited periodic stability method and of the manuscript's rare-field applicability, with priority and independent referee review still unresolved. The candidate contribution is the pairing of the six genuine torus-plane inequalities with Haar winding pricing in the *same* finite Wilson numerator and denominator; neither the critical matrix integral nor the elementary group identity separately qualifies as original. No Phase 15, main, public priority decision, or frozen manuscript change.

[Reproducible internal fixture](verify-periodic-winding-commutator-doubling.mjs): 504 exact/noncommuting periodic plane constructions (10,080 face words), 54 actual seam-face count reconstructions, 1,024 quaternion commutator checks, 3,072 lower tubular controls and 120 ratio-control cases. The uniform integral and physical normalization follow from the proof, not these computations.
