# Sharp inverse-frequency ceiling for the aligned Wilson ray on the actual strip

December 10, 2026 UTC · Track A D1 · exact base 437adf298ce61183e4976ca1b784a44aa79e3618. This uses the prior genuine compact anisotropic period-seven Wilson sequence on the full physical Gauss space. It does not replace the pinned isotropic stress trace.

**Result.** The co-varied action derivative's \(O(\omega)\) cancellation from the [one-face exit proof](2026-12-10-wilson-aligned-ray-one-face-exit.md) is **sharp** on the original pair of distinct physical slope bands. The signed virtual-return operator changes the two strip diagonal prices by only \(19/420\), not enough to cancel their relative electric correction of 3. The actual normalized cross-slope source therefore has nonzero leading squared coefficient \(1540081/102312000\) after scaling by \((s\beta)^2\). The order-two inverse-frequency cost has a positive lower limit, whereas any strictly higher inverse-frequency moment from this pair diverges. No original-period high-energy truncation or comparison of unphysical electric energies is used to count the transitions.

## 1. Work with the two actual strip characters, not a fitted transfer

In the spatial \(xy\) strip of three neighboring faces, let \(\psi_a\) be the product of fundamental characters around the two separated end faces, and \(\psi_b\) the character of the entire eight-edge perimeter. They are normalized and gauge invariant by Haar orthogonality and the disjoint support of the end loops. They sit inside the full eight-fundamental sector \(P\). The [original anisotropic slope calculation](2026-12-10-wilson-magnetic-derivative-low-band.md) proves this span **reduces** \(S=D+PVP\), and gives the exact block
\[
 S\big|_{a,b}=\begin{pmatrix}6&1/8\\1/8&9\end{pmatrix},\quad
 \gamma_+-\gamma_-=\frac{\sqrt{145}}4 .
\]
Use its normalized eigenvectors \(\psi_\pm\) as witnesses in the corresponding full slope eigenspaces, which may have multiplicities. We do not change the compact transfer, the marked source, temporal direction, normalization or Hilbert space.

From the previous theorem, after polar transport and subtraction of the exactly energy-diagonal part, the matrix coefficient of the actual normalized ray divided by \(s\beta\) is given by
\[
 W=-D+\mathcal R,\qquad
 \mathcal R=2\sum_{c\ne24}\frac{P V\Pi_c V P}{c-24},\qquad V=\sum_p v_p,\quad v_p=\tfrac12\chi_1(U_p).
\]
Every fundamental plaquette multiplication toggles link parity on its four edges, and \(\Pi_c\) preserves that parity on every link. For diagonal entries in \(\psi_a\) or \(\psi_b\), cross-face terms with \(p\ne p'\) vanish, since they leave nonempty parity difference. For the off-diagonal entry the two supports differ by exactly the central face's four edges. Distinct elementary faces in the period-seven lattice share at most one edge, so their parity symmetric difference has six or eight edges; the same face twice has zero. Thus \(\langle\psi_a,\mathcal R\psi_b\rangle=0\) **without cancellation among denominators or reduction of the full intermediate eigenspaces**. The subspace need not reduce \(W\); its two-by-two form is enough for the two witnesses.

## 2. Evaluate the true return coefficients

For each spatial face and each witness, let \(k\) be the number of its edges already carrying the fundamental. On a non-shared face edge multiplication introduces a fundamental. On a shared edge the product decomposes exactly into the label 0 and label 2 sectors. Let \(J\) be a subset of shared edges constrained to label zero and \(G(J)=\|\prod_{e\in J}P_{0,e}\,v_p\psi\|^2\), with \(P_{0,e}\) the Haar average on that link. On this finite product, the exact weight for the set of zero edges to be **exactly** \(J\) is
\[
 F(J)=\sum_{R\supseteq J}(-1)^{|R|-|J|}G(R).
\]
This is projection inclusion–exclusion for commuting link representation projections, not an independence assumption. The intermediate Casimir change is \(\Delta=12-6k+8(k-|J|)\). The total return price from a single face is \(\sum_{\Delta\ne0}2F(J)/\Delta\). The excluded \(\Delta=0\) summands belong to \(P\) by the proved genuine one-face rule. All denominators are actual limits of the corresponding transfer detunings, not replacement physical Bohr energies.

### Exact integration and independent cross-check

Compute \(G(J)\) by Haar-averaging the actual two characters on the removed links before squaring. On each removed link the integrand has degree at most two in the real quaternion coordinates; the eight signed coordinate vectors integrate that degree exactly. This averaging preserves gauge invariance on the remaining graph, since left/right Haar changes absorb the endpoint gauges on every removed link. Therefore a spanning forest in the remaining graph can be set to identity in the squared integral. Its cycle links are independent Haar variables by exact product Haar and left/right invariance; there are at most three for every nontrivial face in these geometries. The squared expression has degree at most four separately in each remaining link.

Use either of two explicit rules for the latter integral: the eight coordinate vectors together with the sixteen \((\pm1/2,\ldots,\pm1/2)\), or all twenty-four signed two-coordinate vectors \((\pm e_i\pm e_j)/\sqrt2\), \(i<j\). Both give independently the sphere moments \(\mathbb E q_i^2=1/4,\ \mathbb E q_i^4=1/8,\ \mathbb E q_i^2q_j^2=1/24\) and zero for monomials odd in a coordinate. This establishes exactness to degree four directly, rather than assuming a sampling error; the first nodes are the known [Hurwitz units](https://math.ucr.edu/home/baez/8_and_24/8_and_24_web.pdf#page=16). With the second rule, factor out its \(\sqrt2\) denominator once per appearance of that edge, then square the common factor; the sum is again exact rational. For a disjoint face, integrating any one face edge gives \(\|v_p\psi\|^2=1/4\), whether or not graph vertices coincide. For a face equal to one end loop of \(\psi_a\), the character identity \(\chi_1^2=\chi_0+\chi_2\) separately verifies the exact two all-zero/all-two possibilities.

The following is the complete orbit-independent arithmetic for the two chosen strips inside the same torus; zero-weight detunings are omitted from the table. The attached script verifies each nonnegative joint weight and its sum, tests a wrapping translation, and independently recalculates every nontrivial channel with the second exact rule.

| Face group | Count for \(a\) | Count for \(b\) | Nonzero \(\Delta:\) weight | Price per face |
|---|---:|---:|---|---:|
| No shared edge | 1004 | 1002 | \(12:1/4\) | \(1/24\) |
| One shared edge | 22 | 24 | \(6:1/16,\ 14:3/16\) | \(1/21\) |
| Central face, two opposite edges | 1 | 1 | \(0:1/64,\ 8:3/32,\ 16:9/64\) | \(21/512\) |
| End face, four shared edges | 2 | 0 | \(-12:1/4,\ 20:1/4\) | \(-1/60\) |
| End face, three shared edges | 0 | 2 | \(-6:1/16,\ 18:3/16\) | \(0\) |

In particular the three-edge return cancels **exactly** despite two nonzero intermediate weights; taking positive prices would give the wrong answer. The difference is
\[
 \mathcal R_{bb}-\mathcal R_{aa}
   =-2/24+2/21+2/60=19/420,\qquad
 W_{bb}-W_{aa}=-3+19/420=-1241/420.
\]
Since \(W_{ab}=0\), rotating to the true slope block gives
\[
 |\langle\psi_-,W\psi_+\rangle|^2
  =\frac{(1241/420)^2(1/8)^2}{(9-6)^2+4(1/8)^2}
  =\frac{1540081}{102312000}>0. \tag{1}
\]

## 3. Sharp original-period spectral consequence

Choose normalized projections of \(\Omega_s\psi_\pm\) into the full corresponding moving slope bands. Their inverse polar images converge to \(\psi_\pm\). The [operator limit at the exact ray](2026-12-10-wilson-aligned-ray-one-face-exit.md#3-a-same-transfer-derivative-estimate-and-its-effective-signed-coefficient) therefore yields (1) as the true scaled squared entry between those two unit vectors. The removed term was the literal energy-diagonal function \((T_s-k)/s\); distinct bands have zero such matrix element even after the vacuum normalization. The strict-positive frequencies between the two bands are asymptotic uniformly to \((\sqrt{145}/4)s\beta\), both original energies tend to 12, and the original partition converges to the previously qualified \(Z_E(B)\). The total cross-band Hilbert–Schmidt norm dominates the single witness. Since \(\exp(-2h_0a\omega)\to1\) on the collapsing cross frequencies, the original normalized spectral mass of these actual oriented pairs satisfies
\[
 \liminf_{\beta\to\infty}(s\beta)^{-2}
   W_{\rm ray}(\text{these positive cross-band frequencies})
 \ge \frac{1540081}{102312000}\frac{e^{-12 B}}{Z_E(B)} .
\]
Together with the previous \(O((s\beta)^2)\) upper bound, this makes the second inverse-**frequency** moment bounded but nonvanishing on this pair, while for every \(q>2\) its inverse-frequency cost diverges at least as \(\beta^{7(q-2)}\). It is not a contribution from an exactly zero mode. A known positive vacuum threshold in this example does nothing to remove these excited-to-excited transitions. None of this implies a failure of the isotropic Yang–Mills stress itself or bounds the inverse-\(5/2\) moment in invariant mass squared. The selected source is homogeneous and the spatial box is fixed.

**Decision.** Stop extending the same fixed-strip mechanism by changing cutoffs or optimizing its powers. Simple joint linear derivative alignment is genuinely useful, but *insufficient* for an order above two even in this genuine compact control. In the actual physically normalized Wilson source, seek an additional paid macroscopic interacting cancellation or a direct retained-exterior/Gibbs bound; do not transfer this anisotropic lower bound as a native one. [Exact fixture](verify-wilson-aligned-ray-sharp-strip.mjs) replays 6,174 face placements across comparisons and 444 at-least-singlet Haar integrals with two positive node families, with no floating inference of the coefficient. There is no separate referee or mass-gap claim.
