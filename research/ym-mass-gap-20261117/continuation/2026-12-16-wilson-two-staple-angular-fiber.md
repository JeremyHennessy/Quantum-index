# A Wilson signed score retains angular noise even at fixed full staple vector

December 16 UTC · Track A C/D1 · exact base 89228d9f8b6c3d480542dc7b72d5bad0dad10a90 · original compact SU(2) Wilson law. Research only.

**Result.** For one actual selected six-staple star, let \(H_a=\mathbb E[W_a\mid B]\) be the native affine score after exact selected-link integration, as in the [dense signed score](2026-12-10-wilson-dense-anisotropy-score.md). Choose any two different staple slots \(i,j\) with deterministic \(a_i\ne a_j\). There is a richer information field \(\mathcal G\) containing the **entire** six-staple resultant \(K\) (not only \(|K|\)) and every raw link outside the two mobile outer parallel links, for which the original ensemble obeys
\[
 \inf_{Z\in L^2(\mathcal G)}\mathbb E|H_a-Z|^2
   =\mathbb E\operatorname{Var}(H_a\mid\mathcal G)
   \ \ge c\,|a_i-a_j|^2/\beta^2
\]
for sufficiently large \(\beta\), uniformly in nondegenerate admitted bare volume. Thus even knowing the full exact selected-link heat-bath vector in its own gauge chart does not recover the signed retained score at its first thermal scale. This is an original-law angular obstruction, distinct from fitting approximate radial concentrations. For the actual isotropic uniform-weight star all differences vanish and the score **is** a function of \(K\); the result applies to unequal weights, including a spatial versus temporal slot of a spatial link for a literal anisotropy, not an asserted identity for the complete renormalized scalar source. It gives no bound on propagation or physical energies.

## 1. Two genuine outer links leave an exact angular fiber

Work on the admitted even periodic Wilson pages with side lengths at least four, or identically in a buffered star with nondegenerate incidence. Use exactly the orientation of the [quarter-link integration](2026-12-10-wilson-dense-anisotropy-score.md). Each of the six staples has one distinct middle link parallel to the selected link, offset by a single positive or negative transverse step. Two of these outer links cannot occur in the same plaquette: parallel links on a plaquette must be separated by one transverse step, but the two signed offsets differ in two units. Neither belongs to the eliminated mask because its plaquette already contains the selected link. Fix all raw links except these two, writing \(\mathcal F\) for that information. In particular the realized central link \(U\) and the four other oriented quaternions \(v_k\) are fixed. The mobile staple coordinates \(v,w\) are separate Haar isometries of the two free raw links. By the exact local Wilson weight (the standard heat-bath structure is classical, cf. [Creutz](https://doi.org/10.1103/PhysRevD.21.2308)), their conditional joint density is proportional to
\[
 \exp\{\beta(C_v\cdot v+C_w\cdot w)\}, \qquad |C_v|,|C_w|\le6 .
\]
Each force vector is a sum of six oriented unit quaternions, one of which equals \(U\) due to the shared central face. The choice of gauge frame for this proof is the common fixed \(U\) frame; resulting variance statements are gauge invariant.

Let \(S=v+w,\ D=v-w,\ K_0=\sum_{k\ne i,j}v_k\), so that \(K=K_0+S\) and set \(\mathcal G=\sigma(\mathcal F,S)\). Since \(\mathcal F\) knows \(K_0\), using \(S\) or \(K\) gives exactly the same information. At \(0<|S|<2\), the Haar-pair conditional \(D\) is uniform on the radius \(r=\sqrt{4-|S|^2}\) two-sphere in \(S^\perp\subset\mathbb R^4\): orthogonal rotation invariance fixing \(S\) is transitive on that sphere and leaves the underlying pair law unchanged. In the actual law its conditional density relative to that uniform sphere is proportional to \(\exp[\beta(C_v-C_w)\cdot D/2]\). The formula follows by substitution \(v=(S+D)/2,\ w=(S-D)/2\); endpoints of the radius interval are null. All remaining free information for this weighted score is one exact angular component:
\[
 H_a=H_0(\mathcal G)-\tfrac12(a_i-a_j)m(\beta|K|)\,(K/|K|)\cdot D
 \quad (|K|>0).
\]
Here \(m=z'/z\) for the originally normalized SU(2) star law, with no assumed independence of full retained fields.

## 2. A uniform thermal-scale event in the original law

The elementary Wilson face moment bound used in the dense proof gives \(\mathbb E(1-\Re U_p)\le C/\beta\) on these pages. By Markov and a finite union bound, with probability at least \(3/4\), each of the four fixed staples at the central star is within \(M/\sqrt\beta\) of \(U\) and each of the six force directions of each mobile link is within \(M/\sqrt\beta\) of its realized \(v\) or \(w\), respectively, with both \(v,w\) within \(M/\sqrt\beta\) of \(U\). The relevant errors are Euclidean quaternion distances whose squares are twice the original face deficit; the finite number of faces does not grow with volume. The event implies the weaker **complement-measurable** event \(G\) that the four fixed staples are in the indicated caps and \(|C_v-6U|+|C_w-6U|\le C_M/\sqrt\beta\). Thus \(\Pr(G)\ge3/4\); no good-event conditioning on a mobile link is used afterward.

On \(G\) the independent conditional heat baths in scaled tangent coordinates have a uniform positive lower density on each fixed bounded coordinate ball. Explicitly put \(U=(1,0)\) by a fixed orthogonal transform and write \(v=(\sqrt{1-|x|^2/\beta},x/\sqrt\beta)\), with \(w\) similarly. For \(|x|\le L_0\), the normalized Haar element is \(\asymp\beta^{-3/2}dx\); each force has norm bounded above and below away from zero and its axis is \(O_M(\beta^{-1/2})\) from \(U\). Consequently \(\beta(C_v\cdot v-|C_v|)\) is bounded below on the chart, and \(z(\beta |C_v|)\asymp e^{\beta|C_v|}\beta^{-3/2}\). The latter comparability is the elementary radial cap integral on \(S^3\); no Gaussian approximation is needed. This gives a lower probability independent of volume or \(\beta\) for any two fixed compact scaled tangent balls of positive volume in that chart.

Write \(K_0=(4+O_M(\beta^{-1}),h/\sqrt\beta)\) with \(|h|\le4M\). Take \(x,y\) in two fixed small balls centered at \(t e_1+e_2,t e_1-e_2\), with \(t>2M+4\). Then \(r=|D|\asymp\beta^{-1/2}\). Furthermore the first-versus-tangent minors of \(K_0\wedge S\) equal \([4(x+y)-2h]/\sqrt\beta+O_M(\beta^{-3/2})\); the displayed choice bounds their norm below by \(c_M/\sqrt\beta\). In particular
\[
 |P_{S^\perp}(K/|K|)|=|K_0\wedge S|/(|S|\,|K|)\ \ge c_M/\sqrt\beta,\qquad |K|\ge3 .
\]
The two resulting inequalities on \(r\) and projection are \(\mathcal G\)-measurable and hold on an event of joint probability bounded below; the two-ball event is used only to lower-bound the probability of this \(\mathcal G\)-measurable event. On it \(\beta|C_v-C_w|\,r/2\le C_M\); hence the conditional angular density is bounded below by \(e^{-2C_M}\) times uniform measure. For any linear mark \(u\cdot D\) the conditional variance is at least \(e^{-2C_M} r^2|P_{S^\perp}u|^2/3\), by the infimum over constants in the variance and the exact uniform two-sphere covariance. Also \(m(\beta|K|)\ge c>0\) for large \(\beta\) by its exact compact radial formula. This proves the bound by integrating on the stated event, with no claim of factorization between different stars. The comparison requires no tail clipping of the actual score.

## 3. What this changes

An exterior model that keeps only the star resultant, even together with a complement richer than the real retained-data covariates, cannot discard this local angular term for a signed anisotropy while retaining \(o(\beta^{-1})\) RMS precision. A purely local mean-square obstruction is not an ambient cross covariance lower bound: innovations could be orthogonal across sites or suppressed by the actual normalized full source. In particular the uniform-weight, Maxwell/soft-mode, hidden state, coherent exterior, rare-relative and perimeter controls forbid promoting this to any mass statement. The next useful test is joint covariance of this *specific pair-angle component* in two physical regions or exact suppression under the full calibrated scalar combination, not another scalar radial dictionary or a conditional interior estimate. [Algebra fixture](verify-wilson-two-staple-angular-fiber-2026-12-16.mjs) checks exact pair geometry and signed dependence on rational quaternions independently; thermal probability and uniformity are supplied by the proof.
