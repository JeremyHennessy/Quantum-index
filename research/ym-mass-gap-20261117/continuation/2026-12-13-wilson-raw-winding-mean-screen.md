# Raw winding-conditioned scalar means disappear on actual logarithmic Wilson pages

December 13, 2026 UTC · Track A C/D1 · exact base 8fdd67b3c7b048e6098463eeac91a75940662e5c · research only.

**Result.** In the actual homogeneous periodic compact SU(2) Wilson law, the **joint** contribution of the four primitive rooted winding holonomies to the covariance of physically normalized retained-source means is smaller than every fixed mesh power at \(\beta=O(\log(1/a))\). This holds for two marked packets on separated time slabs, even if each packet uses an entire spatial slice, and after conditioning on any additional retained exterior. It holds also when the four raw windings are reduced to their simultaneous gauge orbit or to any measurable summary. No Wilson action terms, thermal states or fields in the marked packets are dropped. This is a bound for one precisely defined neutral exterior sigma-field, **not** one for the whole exterior or for a real-time frequency window.

The result distinguishes the two orders of limits on the same observable: for the bare six-orientation \(\beta a^{-4}\) action mark at fixed physical four-volume \(\mathcal V\), the [compact weak-first winding-conditioned result](2026-12-11-wilson-winding-angular-covariance.md) gives a nonzero covariance \(3/\mathcal V^2\); on logarithmic pages it tends to zero. The latter does not disprove the [different ordinary zero-spatial lightlike line](2026-12-13-wilson-toron-zero-spatial-line.md), which already survives elimination of the harmonic cross term in that ordered diagnostic. It does rule out importing its fixed-lattice **raw winding chart** as a physical coherent variable.

## 1. Four actual rooted loops and unloaded arcs

On a rectangular periodic nonaliasing four-dimensional Wilson lattice use the four positive coordinate cycles from a common root. They share just that vertex; the same raw group-valued products serve as the four fundamental rooted windings in the earlier tree gauge. To see this, extend the union of their nonwrap paths, a tree, to a maximal tree with no wraps. Choose on each cycle a contiguous segment of \(L_\mu\) links avoiding edges touching the root and every link used by either marked packet. On pages with fixed positive physical side lengths, choose the root time in an open time interval disjoint from both support slabs and reserve an interior temporal segment there. The three spatial arcs stay at that time and may run along each fixed physical circle. After shaving one fixed stencil margin and the two root-end links, \(\min_\mu L_\mu\ge c_*/a\). This covers full-spatial-slice packets provided there is an open temporal interval of fixed positive length left; arbitrary full-period supported packets are not claimed.

No plaquette contains two selected links. Parallel edges of a plaquette are on transversely displaced rails; there is only one selected rail per direction. Perpendicular edges of a plaquette meet, and different root axes meet only at the root, which active edges avoid. Let \(\mathcal E\) fix every other link, including the unused factors of all four winding words. All original plaquettes are kept. Conditional on \(\mathcal E\), the active links are independent exact Wilson single-link tilts \(U=M_eV\) with normalized central density proportional to \(\exp(\kappa_e\Re V)\), \(0\le\kappa_e\le6\beta\). The fixed exterior fields and all staples are unrestricted, with zero staples interpreted as Haar. If a product is placed in the tree frame, no random gauge transformation of the selected segments is needed: there is a rooted gauge fixing acting as identity at the root, which leaves the raw word there unchanged. Alternatively push forward onto the simultaneous conjugation quotient.

For a selected segment use the exact [compact heat-bath coefficient estimate](2026-12-13-wilson-spatial-bridge-channels.md#2-character-resolved-conditional-transport): in highest weight \(n\ge1\), its ordered matrix Fourier coefficient has operator norm at most \(\exp[-n L_\mu/(8\beta)]\). Multiplication by the unused word factors or reversal of orientation cannot change the estimate. With \(q_\mu=\exp[-L_\mu/(8\beta)]\), absolute Peter–Weyl summation gives the conditional density \(p_{\mathcal E,\mu}\) of each full actual rooted winding against probability Haar with
\[
 \|p_{\mathcal E,\mu}-1\|_\infty
 \le\sum_{n\ge1}(n+1)^2q_\mu^n
   =\frac{1+q_\mu}{(1-q_\mu)^3}-1.
\]
Indeed the Fourier inversion trace costs at most a second factor of the irrep dimension, even with noncommuting oriented staples. Conditional across **all four** words the density is their product since the mutable arcs have disjoint plaquette incidence. Thus its multiplicative deviation from product Haar is bounded by
\[
 \delta=\prod_{\mu=0}^3\frac{1+q_\mu}{(1-q_\mu)^3}-1,\qquad
 |p_\mathcal E(w)-1|\le\delta .
 \tag{1}
\]
For the lower side, if the individual bounds are small, expand the product with minus signs; its deficit cannot exceed the all-plus difference. We use only pages with \(\delta<1\), automatic eventually along the stated trajectory. The proof is in the actual law without small-field input, and (1) persists after any measurable quotient of the four windings (use conditional expectation in the reference Haar law). This revisits earlier positive-color screening only as a tool: the conclusion below concerns **neutral conditional means of the unmodified full source**, not transporting an adjoint end field.

## 2. Source-weighted covariance debit, with every retained field and rare event allowed

Let \(W\) be the rooted tuple or any measurable function of it. Let \(\mathcal H\subseteq\mathcal E\) be any smaller exterior information, and \(F,G\in L^2(\mu)\) be arbitrary actual retained marks (by construction the full pinned polynomial stress packets are \(\mathcal E\)-measurable). Denote
\[
 F_0=\mathbb E[F\mid\mathcal H], \qquad U_F=\mathbb E[F\mid\mathcal H,W]-F_0.
\]
Conditional on \(\mathcal H\), Bayes with the reference Haar or its pushforward gives
\[
 U_F(w)=\frac{\mathbb E[(F-F_0)(p_\mathcal E(w)-1)\mid\mathcal H]}
                    {\mathbb E[p_\mathcal E(w)\mid\mathcal H]}.
\]
Fubini permits consistent almost-everywhere versions. Hence at every admissible \(w\),
\[
 |U_F(w)|\le\frac{\delta}{1-\delta}\,\mathbb E[|F-F_0|\mid\mathcal H].
\]
Even if \(W\) is only observed to fall in an arbitrarily rare measurable event, integrate the same inequality in the actual conditional law on that event; there is no factor inverse in its probability. Consequently
\[
 \|U_F\|_2\le\frac{\delta}{1-\delta}\|F-F_0\|_2.
\]
Each \(U\) has conditional mean zero given \(\mathcal H\), so subtracting the exact two retained covariances gives
\[
 \left|\operatorname{Cov}(\mathbb E[F\mid\mathcal H,W],\mathbb E[G\mid\mathcal H,W])
        -\operatorname{Cov}(F_0,G_0)\right|
 \le\left(\frac{\delta}{1-\delta}\right)^2
             \|F-F_0\|_2\|G-G_0\|_2 .
 \tag{2}
\]
The complex version uses conjugation on one covariance leg. Neither (1) nor (2) uses the dimensional size of the other retained data or bounds their covariance.

At \(L_\mu\ge c_*/a,\ \beta=O(\log(1/a))\), (1) is superpolynomially small in \(a\). The literal fixed normalized scalar packets have at worst polynomial coefficient/support amplification in their original implementation, as in the [full fixed-source halo comparison](2026-12-13-wilson-same-law-stress-halo.md); bounded local group polynomials and finite packet size already give a conservative polynomial bound on their \(L^2\) norms. Thus (2) is superpolynomial in **their original physical units**; no rescaling of the stress or presumed away-from-zero denominator was used. The type of finite-box input isolated by this theorem is the covariance of those conditional means, including nontrivial neutral functions of the windings, not their color labels.

## 3. Noncommuting limits and decisive boundary

Set \(\mathcal H\) trivial. In the fixed-lattice weak-first result the conditional covariance for orientation vectors \(w,w'\) is \(w^\mathsf TCw'/(4V_a^2)\) with \(C=\frac32I+\frac16 J-\frac12O\), where \(O\) pairs complementary orientations and \(V_a=\mathcal V/a^4\). For both marks the complete bare all-plus action gives \(w=w'=\mathbf 1\) and \(w^\mathsf TCw'=12\). Multiplying by \(a^{-4}\) on each face-sum after the fixed-lattice \(\beta\to\infty\) limit therefore gives exactly \(3/\mathcal V^2\). Equation (2) for the same raw winding quartet and same bare normalized mark gives zero in the simultaneous logarithmic regime. There is no uniform extension of that weak-first **raw winding-conditioned** floor. Likewise for two different directions, independence in (1) gives the limiting raw commutator trace \(1/4\) (average \(2|\Im U\times\Im V|^2=3/4\) for independent Haar), whereas the weak-first log-chart windings approach central values and the trace tends to one. This is raw perimeter randomization, **not** proof of noncommuting continuum curvature or an argument that physical coherent modes are absent. The aspect-rescaled angular law and \(C\) are from the prior winding-angular analysis; this note does not claim discovery of their constants.

At full \(\mathcal E\), equation (2) is tautological since \(F,G\) are already known. At coarser \(\mathcal H\) it only controls the additional raw winding information. It says nothing about the ambient connected covariance \(\operatorname{Cov}(F_0,G_0)\), the mixed conditional-response term, a physical coarse winding variable formed from many links, ordinary near-zero scalar propagation, or the calibrated invariant inverse moment. Conditioning on all the winding variables does not make a new local reflection-positive source: one of them goes around time. Do not turn (2) into a Bohr bound, remove it from the native measure, or interpret it as a gap. Retain the [full-cross-section singlet counterexample](2026-12-13-wilson-cross-section-haar.md): raw winding screening and a surviving local neutral scalar covariance are compatible. The next substantive test is the genuine connected covariance of retained local-source means or a properly justified coarse coherent variable, not a wider collection of the same raw line variables. The massless and log-soft controls remain unaffected.

[Reproduction](verify-wilson-raw-winding-mean-screen.mjs) independently enumerates actual cubical incidence, checks the character series, conditional mixture including tiny event probabilities, and the inherited orientation matrix/complete-sum contrast. It is not a quantum simulation, a certification of a continuum limit, or external referee review.
