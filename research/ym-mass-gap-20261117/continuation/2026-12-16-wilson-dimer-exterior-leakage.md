# The real cubic exterior couples the open Wilson dimer at first order

December 16 UTC · Track A C/D1 · base ca25c5f604974fe520a8fb2049256e7c4f68607b. Actual compact ordered-time SU(2) Hamiltonian on periodic cubic tori of side \(L\ge5\).

**Result.** Embed the two bare \(E=48\) states \(u=(0,4,4),v=(1,3,4)\) from the [open two-square dimer](2026-12-16-wilson-theta-resonant-dimers.md) by setting every other link to the trivial representation. For the *full* Wilson plaquette sum \(W\), let \(P=P_{48}(K)\) be the complete Gauss electric-shell projection and \(D\) the orthogonal projector onto the span of \(u,v\). Then
\[
 \bigl((P-D)W D\bigr)^*\bigl((P-D)W D\bigr)
 =\operatorname{diag}(22/5,18/5)
\]
on those two unit vectors. No nonzero combination of the embedded dimer decouples from its actual same-shell exterior, even at first order. Separately, the difference of the two *diagonal* second-order virtual energies, computed against the entire complement of \(P\), is \(60227/56100\), independent of the torus size. That is not the off-diagonal stress amplitude after full resonant diagonalization. It differs from the two-square result even after removing all purely remote contributions.

## 1. Exact one-edge face norm, with arbitrary Gauss entanglement at its endpoints

Use \(H=K-gW\), \(K_\ell=t(t+2)/2\) on highest weight \(t\), and unnormalized fundamental traces for \(W\). Suppose a face has three vacuum links and one active link of highest weight \(t\); the active link may be entangled with any other link, with no product assumption on its two endpoint colors. The three vacuum links contribute a single product Haar variable \(V\). Expanding \(\chi_1(UV)\) and integrating \(V\) makes the two fundamental matrix indices incoherent, with weight \(1/2\). In a normalized \(t\) link matrix element, the projection of a product with an ordinary fundamental matrix element onto \(s=t\pm1\) has Clebsch–Gordan coefficients on the left and right, and relative normalization \(\sqrt{d_t/d_s}\). The partial trace of the spin-\(s\) projector of \(t\otimes1\) on the spinor is \((d_s/d_t)I_t\): it is scalar by equivariance and its trace is \(d_s\). Both ends therefore give the projected squared norm
\[
 p_+(t)=\frac{t+2}{2(t+1)},\qquad
 p_-(t)=\frac{t}{2(t+1)} .
\]
This argument proves a scalar operator identity on the entire active carrier including its endpoint indices, not just an unentangled basis input. Equivariance makes its restriction to the actual Gauss states exact. When \(t=0\) only the first term exists; a face of four vacuum links is included as that case. This uses the standard link Haar/CG [plaquette multiplication in a spin-network basis](https://arxiv.org/abs/hep-lat/9911019), not a claim of novelty for bare recoupling.

The changes in \(K\) are \(t+6\) and \(4-t\), since the other three edges acquire fundamental energy \(9/2\). In particular a face touching a single \(t=4\) link puts squared norm \(2/5\) **back into the same exact energy shell**, with all new Gauss intertwiners retained. At \(t=3\) the analogous downward hop has gap 1, not zero. The distinction uses the true electric Casimir and is not an assignment of physical frequencies.

## 2. Count the exterior columns without a proportionality guess

For two adjacent coplanar elementary squares on \(L\ge5\), every other elementary face shares at most one edge with their seven-link union. The shared edge has two exterior adjacent faces; each of the six perimeter edges has three exterior adjacent faces. This can be counted by the two possible plaquette planes incident to a link and the two sides in either plane. The outside face with a coplanar perimeter edge cannot also include a second union edge; any transverse face has only one edge in the original plane. These counts are unaffected by a torus translate.

For \(u\), \(t=4\) on the shared edge and all three right outer edges, so \(2+3\cdot3=11\) exterior faces resonate. For \(v\), only the right three outer edges still have \(t=4\), giving nine; the shared edge is now \(t=3\), the three left outer edges \(t=1\). For any \(P_E\), projected vectors from distinct faces for the same starting state are orthogonal. A fundamental face flips the parity of its four highest weights and does not change the others, a physical statement of the exact link center character. Distinct elementary faces have distinct parity changes. For the two different starting states a cross-inner-product would require \(p\triangle q\) to equal the boundary of the left face. For distinct unit faces this is impossible: \(|p\triangle q|\) is at least six since they share at most one edge; for equal faces it is zero. There is no assumed independence of color recouplings in this orthogonality argument. The original two-square face moves are exactly those in the open calculation and have no other equal-energy component; exterior faces necessarily excite new links and cannot lie in \(D\). These give the claimed full-shell leakage Gram. In particular the size of the smallest leakage for a normalized isolated combination is exactly \(\sqrt{18/5}\) in the named trace units, regardless of volume.

## 3. Active and spectator pieces of the full second-order diagonal

Define \(Q=1-P\), \(A=PWQ(48-K)^{-1}QWP\) with the inverse defined on \(Q\); this is the bare second-order virtual operator, not the actual stress mark. Cross-face terms on either diagonal vanish by the same parity. For one exterior face the entire contribution, excluding the zero denominator, is
\[
 F(t)=-\frac{p_+(t)}{t+6}
      -1_{t\ne4}\frac{p_-(t)}{4-t}.
\]
At \(t=0,1,3,4\) this is respectively \(-1/6,-4/21,-4/9,-3/50\). The \(t=4\) missing piece has not been made harmless: it is the exact first-order resonant leakage in §2. Every face missing the active support contributes the same \(-1/6\) to both diagonals and cancels in the difference. The right outer links also match. The shared edge contributes \(2[F(4)-F(3)]\) to the exterior difference, and the left edges contribute \(9[F(0)-F(1)]\). Thus the connected exterior correction is \(3097/3150\). Add the independently checked open difference \(106489/1178100\) to obtain \(60227/56100\). Direct parity also gives \(\langle u,Av\rangle=0\): two face flips cannot equal one. These are exact finite operator entries, not an inverse-frequency estimate.

## 4. Scope and next decisive calculation

One cannot take the open eigenvectors or line coefficient and attach an exterior with a higher-order error. The real exterior couples this specific block in \(-gPWP\) at order \(g\), and changes its virtual diagonal difference at order \(g^2\). A finite-volume spectral calculation must first use the complete resonant component, including every Gauss intertwiner, before reading a physical source off-diagonal. The diagonal difference computed here is not enough to infer that a line at the open frequency survives, or to bound the true low-frequency signal. It applies neither to a perturbative choice of independent exterior nor to a massless comparator without the compact spin labels. It is compatible with surviving neutral transmission, magnetic sign cycles on larger components, Maxwell and gapless logarithmic controls, and says nothing about normalized weak-physical-coupling or inverse-5/2 spectral summability. No new manuscript originality claim; readiness B is unchanged.

Next: classify the actual connected \(E=48\) shell component generated by the newly restored faces, or construct a source-selective two-time estimate on that component without discarding its retained exterior. The dimension of the two-square isolated cluster is not a valid shortcut.

[Fixture](verify-wilson-dimer-exterior-leakage-2026-12-16.mjs) independently enumerates cubic incidences and parity comparisons on \(L=5,6\), verifies exact rational energy changes and probabilities, and reproduces the exterior and total diagonal differences (4,039 assertions). The uniform graph and Haar arguments are analytic; no external referee or priority claim.
