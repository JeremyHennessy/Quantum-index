# The actual signed quartic Wilson crossing coefficient is nonzero

December 18, 2026 UTC · Track A/C–D1 · compact SU(2), finite-order strong-electric Hamiltonian. The full original-source quartic coefficient mixes the flat and dispersive \(E\) modes at the continuous quadratic resonance. This closes the finite exact cancellation question left by the [nonzero metric](2026-12-18-wilson-crossing-nonzero-metric.md) and [zero cubic return](2026-12-18-wilson-crossing-cubic-return-zero.md). It does **not** establish a finite-box thermal enhancement, a weak-coupling stress moment, or a mass gap.

## 1. Reduce the exact signed source to the first transported quartic

Use \(T=K-uW\), \(W=\sum_p\chi_p/2\), \(P=P_9\), \(R=Q(9-K_Q)^{-1}Q\). Use the same first Kato transported matrices \(F_j\), zero-slope projector \(P_0\), and canonical signed quartic \(D_*\) as in the [linked reduction](2026-12-18-wilson-excited-linked-quartic.md). Denote
\[
M=-PWP,\quad B=PWRWP,\quad C=-PWRWRWP,\quad N=PWR^2WP,\quad D=PWRWRWRWP .
\]
On diagonal momentum take \(b=(1,-1,0)\), \(f_{it}=b_i-b_j\) for long/short rectangular axes \(i,t\) and remaining \(j\); \(f\) is the actual flat quadratic input. The previous exact geometry gives \(B_{o0}f=0\) and \(Cf=0\). It also gives \(N_{o0}f=0\): its chair output has only the direction-constant sum-zero part and the odd sign characters, all in the slope kernel, while center parity excludes antipodal output. The first Kato cubic equals \(C-\{N,M\}/2\), so \((F_3)_{o0}f=0\) too. Thus no term from the second transport survives and the actual mixed coefficient is \(\langle v,(F_4)_{00}f\rangle\). The fourth coefficient means that the offdiagonal original commuting-subtracted source has leading factor \(4u^4/\sqrt V\) times this coefficient in the quadratic crossing basis, with the existing overall sign convention. It is not the offdiagonal of the final exact energy eigenbasis at the exact crossing.

### Canonical fourth-order excursion and cutoff

For a direct check of the first frame, write its invariant graph as \(P+\chi\). The graph equation is
\[
 (K_Q-9)\chi=uW_{QP}+uW_{QQ}\chi-u\chi W_{PP}-u\chi W_{PQ}\chi .
\]
Expand through cubic order. The direct rotation is the graph isometry obtained by dividing by \((I+\chi^*\chi)^{1/2}\), and its compressed Hamiltonian is the Bloch Hamiltonian \(9I+uM-uW_{PQ}\chi\) conjugated by \((I+\chi^*\chi)^{1/2}\). Coefficient comparison gives
\[
 F_3^{\rm dir}=C-\tfrac12\{N,M\},\quad
 F_4^{\rm dir}=D-\tfrac12\{N,B\}+\tfrac12\{U,M\}+\tfrac12\{J,M^2\},
\]
where \(U=PW(RW R^2+R^2 W R)WP\) and \(J=PWR^3WP\), with all \(R\)'s reduced. For example the \(u^3\) graph metric coefficient is \(-U-\{J,M\}\) and the \(u^4\) Bloch coefficient is \(D+UM+JM^2-NB\), giving the displayed formula. The direct-rotation isometry's compressed connection starts at order \(u^2\) (the order-\(u\) Gram derivative is symmetric). Its difference from the parallel frame consequently changes \(F_4\) by a commutator of \(M\) with an order-three coefficient. This coefficient is a linear combination of \(x^*y,y^*x\), with \(x=-RW_{QP}\), \(y=RW R W_{QP}-R^2 W_{QP}W_{PP}\). Thus its rectangle-to-antipodal entry obeys the same three-plaquette parity support as \(U\), or a two-plaquette support followed by a same-anchor slope move. Kato parallel transport is standard ([Kato, II §4](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122)); we use the actual excited-shell linked proof, not an assumption that the excited projector is a tensor-product low-energy projector. [Bravyi–DiVincenzo–Loss §§4.2–4.3](https://arxiv.org/pdf/1105.0675#page=32) give the related low-energy additivity principle.

All \(M\) factors act locally within one cube and kill a rectangle even for independent single-face couplings. For a rectangle/antipodal three-face term the [exact cubic witness support](2026-12-18-wilson-crossing-cubic-return-zero.md) has anchor-coordinate sum displacement \(0,\pm1\) (the enumeration gives 288, 144, 144 orders). A rectangle/chair two-face term has the same displacement bound by the complete [two-face witness geometry](2026-12-18-wilson-rectangle-cube-mixing.md). Those bounds, including repeated-face cases of smaller parity, show that the \(M\)-dependent terms and frame commutator above do not affect displacement sum \(\pm2\) in the rectangle-to-rectangle or rectangle-to-chair entries. Subtracting the vacuum coefficient adds only a scalar, which cannot enter them. It is therefore valid to use \(D-\{N,B\}/2\) on **each connected four-face monomial** at these extreme displacements; this avoids applying the unlinked resolvent formula without its normalization.

## 2. Evaluate just the two highest Laurent powers

Enumerate connected face supports of sizes 1 through 4 touching the input rectangular loop. The face adjacency is by shared links. Complete exploration starts at every face containing one of the six input links, grows by a neighbour and deduplicates. The parity of the face multiplicities is respectively empty, empty/both, two of three, or all four. Filter the resulting boundary XOR against the exact rectangle and chair edge dictionaries. The [linked proof](2026-12-18-wilson-excited-linked-quartic.md) eliminates disconnected supports and those not touching the input or output, after vacuum subtraction. The geometry is local (the box extends past every four-face path); even tori of \(L\ge40\) faithfully sample these coefficients. Across all six rectangle orientations this gives 3,144 support/parity/destination cases: 120, 1,158, 660, 1,206 by support size. The anchor coordinate sums lie in \([-2,2]\). Exactly 264 extreme cases attain \(\pm2\); all have four distinct faces and exactly one link with four traversals across the six traces. Every other link occurs twice. All \(24\) orders per case enter the resolvent calculation.

For ordinary twice-traversed links, the intermediate Casimir label at a cut is fundamental exactly when the cut splits the pair; a pair wholly on one side must be trivial there. At the sole four-traversal link, cuts with a \(2|2\) split permit both trivial and spin 1; these cuts share the same pair split. Projecting to trivial replaces that link by separate Haar variables on either side. The spin-1 contraction is the full Haar contraction minus the projected trivial one. At \(1|3\) only the fundamental representation can pass; at \(0|4\) only trivial. The full fourth moment of the uniform quaternion on \(S^3\) has covariance-pairing sum with factor \(2/3\) relative to products of second moments, including orientation signs. Evaluate those pairings by the binary \(\delta,\epsilon\) contractions from the preceding cubic batch. This argument retains the common adjoint channel rather than silently interpreting parity as energy.

In a given channel with the cut parity counts \(n_i\), write \(p_i=18-3n_i-8j_i\), with \(j_i=1\) only for a spin-1 cut on the special link. The three resolvents in \(D\) use \(2/p_i\) unless any \(p_i=0\), where the term is zero. The two folded terms in \(\{N,B\}\) instead require \(p_2=0\), \(p_1,p_3\ne0\), and introduce the squared left or right denominator. Multiply by \(1/16\) for the four insertions. All intermediate states remain gauge invariant, so the zero denominators select exactly the physical \(P_9\) component. The resulting weights are, **per displacement sign**:

| Endpoint | Number | Raw \(D\) | Folded \(\{N,B\}\) | Canonical coefficient |
|---|---:|---:|---:|---:|
| Rectangle | 48 | \(-1/414720\) | 0 | \(-1/414720\) |
| Chair, first class | 72 | \(-1/414720\) | 0 | \(-1/414720\) |
| Chair, second class | 12 | \(17/145152\) | \(1/3456\) | \(-1/36288\) |

Evaluate in the unnormalized dispersive vector of the [metric calculation](2026-12-18-wilson-crossing-nonzero-metric.md), extending its formula as a Laurent test with \(\mu=-7672/28177\) **fixed**, not by assuming it remains an eigenvector away from the crossing. Put \(z=e^{iq}\), \(iy=(z-z^{-1})/2\). This vector has constant active rectangle components \(b_t\), constant chair components \(\mu b_t\), and an odd chair component proportional to \(iy(1+\mu)\). For a destination displaced by \(d\), the symbol convention is \(z^{-\sum d_i}\); the bra odd term conjugates \(iy\) to \(-iy\). In the chair dictionary a constituent face at side \(u=0,1\) means omitted transverse sign \(1-2u\). Contracting the 264 extreme entries therefore supplies
\[
 c_3=\frac{12063775}{388415211264},\qquad
 c_2^{\rm ext}=\frac{59503}{1947594240}.
\]
The first value is the **entire** \(z^3\) coefficient. The only uncomputed contribution to \(z^2\) comes from multiplying displacement-sum-one chair entries by the bra's odd factor. It is divisible by 1367 in the localization of the rationals at that prime because \(1+\mu=20505/28177\).

## 3. Nonvanishing certificate without lower coefficients

All Laurent coefficients of this finite test belong to \(\mathbb Z_{(1367)}\). At four insertions an intermediate polynomial has at most 22 fundamental factors and each link's degree is at most five. Its bounded kinetic grid lies between 0 and 77: use \(K_e=n(n+2)/2\) and sum degrees. Casimir polynomial projectors and the reduced resolvent divide only by differences of the allowed half-integers, whose integer numerators have absolute value below 1367. The Haar quaternion integrals have only small factorial denominators at these degrees. Kato series denominators, vacuum subtraction and the fixed dispersive constants likewise introduce no factor 1367. Thus no inaccessible lower coefficient can supply a nonintegral term in the following arithmetic test.

The continuous resonance satisfies \(a z^2-hz+a=0\), \(a=20505=15\cdot1367\), \(h=17078\). Put \(w=az\); of the two \(1367\)-adic roots of \(w^2-hw+a^2=0\), choose the one lifting \(w=h\) modulo 1367 (simple-root Hensel argument). The corresponding \(z=w/a\) has valuation \(-1\). Divide the Laurent test by \(z^2\). Terms of degree at most one vanish modulo 1367, while \(c_3/a\) is integral, so the residue is
\[
 c_2+c_3 z \equiv
 c_2^{\rm ext}+(c_3/a)h\equiv 297+1195\equiv 125\not\equiv0
 \pmod{1367}.
\]
The quadratic for \(z\) has negative discriminant and is irreducible over \(\mathbb Q\). Consequently nonvanishing at this root in the local field certifies nonvanishing at the physical complex root too. No value of the other coefficients or numerical near-zero threshold is used.

## 4. Scope and independent checks

This resolves the previously open complete mixed coefficient **at fixed order**. The two-level avoided-crossing mechanism is present in the actual Wilson expansion, not just a toy matrix. The exact continuous crossing is not a periodic-grid momentum. To infer a thermal low-frequency contribution one would still need enough momenta in the coupling-dependent crossing window, a remainder controlled on that window, full physical normalization and the original limits. The perturbative regime presently proved shrinks with volume. Neither the magnitude of a finite-order coefficient nor nonzero mixing is a bound on the inverse-5/2 physical moment; Maxwell, gapless logarithmic and hidden-state controls are unchanged. The result has not been externally reviewed or assigned scientific priority.

[Exact finite fixture](verify-wilson-crossing-quartic-nonzero-2026-12-18.mjs): 264 extreme contractions, each with 24 orders and an independent trace-reversal replay; all rational class weights, highest coefficients and residue reproduced. The fixtures witness the finite geometry and arithmetic; the transport, sharing, spin and valuation arguments explain why those computations apply to the actual model.
