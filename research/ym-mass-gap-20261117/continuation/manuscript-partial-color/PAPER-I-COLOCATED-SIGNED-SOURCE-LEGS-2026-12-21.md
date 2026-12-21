# Paper I: normalized signed source legs can meet at the deleted native midpoint

December 21 UTC · Track B1 · additive, exact isotropic Wilson comparison. This treats a newly specified location of the source, not the unbounded physical stress trace or a replacement of the frozen text.

## 1. Interacting bound for a coordinate leg on the actual kinetic midpoint

Use frozen Theorem 2's Gauss-invariant periodic compact SU(2) torus, \(R=C^{1/2}\Pi M_{\rm mag}\), \(A=RR^*/\Lambda\), \(T=R^*R/\Lambda\), and \(Z_N=\mathrm{Tr}T^N\). The original period is compatible as in the theorem and \(\log(2+\beta)/N\le B_0\). Let \(P\) be its specified low proper-subset color projector on the midpoint; \(Q=1-P\). At \(m\) separated prescribed cuts let \(D=1_{\{\beta\sum_{p\in C}h_p>K m\}}\) be the exposed rare action projector, with \(C\) the selected distinct exposed faces. The deterministic Haar cap \(u=\|P(1-D)\|\le e^{-b m}\) holds with \(K\) large fixed and the admitted small \(J+1\le\gamma\sqrt{\beta}\); \(J\) denotes the color cutoff here. Freeze this qualification before changing sources.

Let \(F\) be a genuine gauge-invariant multiplication leg at this same compact-root coordinate, possibly complex or sign-changing, satisfying
\[
 |F|\le c_F\exp\!\left(\lambda\,\beta\sum_{p} w_p h_p\right),
 \qquad 0\le w_p\le1,\quad \sum_p w_p\le L_F
\]
for fixed \(c_F,L_F\), with \(\lambda>0\) sufficiently small. For example this handles polynomial growth in \(\beta\) of a normalized local curvature price at the midpoint: a deterministic convex average of those prices to any fixed power has the displayed envelope with uniform \(c_F,L_F\). Support can intersect the cut action. It is the exact multiplication operator; no clipping and no \(\beta\)-uniform supremum are assumed. It is bounded at each individual finite regulator.

Put \(\widehat R=R/\sqrt\Lambda\) and \(K_F<\infty\) a constant depending only on the envelope and \(B_0\). Then for an appropriately chosen \(K,\gamma\), at the same original \(N\),
\[
 \frac{\|F\widehat R\|_{2N}}{Z_N^{1/(2N)}}\le K_F,\qquad
 \frac{\|P F\widehat R\|_{2N}}{Z_N^{1/(2N)}}\le K_F e^{-c m}.
\]
For a proof, the nonzero eigenvalues of the two Gram operators of \(F\widehat R\) turn its \(2N\)th norm power into the original periodic midpoint expectation of \(\prod_{k=1}^N |F(W_k)|^2\) times \(Z_N\). For a complex multiplier, one can either use the Gram on the original site, \(\widehat R^*|F|^2\widehat R\), or remove its pointwise phase; the repeated classical product is nonnegative. With \(DF\) instead of \(F\), this becomes the same product with \(D(W_k)\) on every seam. The [weighted compact-root midpoint pressure](PAPER-I-PATCHWISE-NATIVE-MIDPOINT-PRESSURE-2026-12-21.md) applies with coefficients \(2\lambda w_p\) in the first case. In the second, use \(D\le e^{-tKm}e^{t\beta\sum_{p\in C}h_p}\) and add \(t1_{p\in C}\), with \(2\lambda+t\le v_0\) so overlaps are paid. The normalization \(Z_N\) is unchanged. Thus the \(2N\)-root gives a factor \(c_F e^{C\lambda L_F}\) for \(F\widehat R\) and an extra \(e^{-(tK-Ct)m/2}\) for \(DF\widehat R\). Finally \(P(1-D)F\widehat R+PDF\widehat R\) is bounded by the Schatten ideal property and the two estimates, with any residual fixed prefactor absorbed in \(K_F\). This uses commutation of multiplication \(D\) with a coordinate leg for the repeated nonnegative integral; it never asserts that \(P\) commutes with either.

## 2. A mixed marked edit, with quadratic debit at one step

Let \(F,G\) have the above envelopes, with independent signs or phases. Compare the original native marked step \(\widehat R^*G^*F\widehat R\) with \(\widehat R^*G^*QF\widehat R\). This positions the two source legs on either side of the **same** physical midpoint deletion. Neither source is clipped or moved to a neighboring time. The error is exactly \((P G\widehat R)^*(P F\widehat R)\), so Hölder yields
\[
 \frac{\|\widehat R^*G^*F\widehat R-\widehat R^*G^*QF\widehat R\|_N}
 {Z_N^{1/N}}\le K_G K_F e^{-2cm}.
\]
Both the unedited and retained marked steps have normalized \(S_N\) costs bounded by \(K_G K_F\) (by factoring \(G\widehat R,F\widehat R\) or their \(Q\)-projections). Hence telescoping a word of \(N\) native steps, with these edits at any prescribed set of steps, uses the sum of their quadratic debits times the actual other mark costs divided by the **original** \(Z_N\). Unmarked native steps contribute normalized cost one. The result is useful for a fixed number of polynomially scaled coordinate probes even if their operator norm diverges at refinement. It does not assert \(QG=GQ\) and is not a result for \(\widehat R^*QG^*FQ\widehat R\); that different edit would need a bound for multiplication *after* a color projection. Nor is it a general theorem for electric derivatives, physically renormalized extensive stress, changes of the denominator, or the inverse fifth moment.

## 3. Attribution and genuine distinction

* [Draper–Gupta §§3.2–3.3, equations (47c)–(54)](https://arxiv.org/html/2610.23681v1#S3) give the original thermal projector readouts at the magnetic split and link/site representation probabilities. They do not claim a mixed signed pair of multiplication legs around a low-color deletion at the compact-root midpoint. Conversely our bound is not a measurement prescription for their projector distribution or basis.
* [Gao, Theorem 1](https://arxiv.org/abs/1410.5688) concerns sequential projective losses. The product factorization of the defect and Schatten comparison here are equally standard operator algebra. Neither abstract framework supplies the native repeated source costs on a \(\beta\)-dependent coordinate multiplier.
* [Biskup, Theorem 5.8](https://www.math.ucla.edu/~biskup/PDFs/papers/Biskup-Prague-notes.pdf#page=44) and [Tomboulis–Yaffe, §II, equations (2.6)–(2.7)](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf#page=3) supply familiar dissemination; the previous patchwise note gives the necessary native root bridge. This companion's extra hypothesis/conclusion is the explicit original-period mixed marked defect with both \(\beta\)-dependent source legs at the deleted slot, not the general chessboard inequality. It is a nontrivial scoped application of the interacting pressure, not an established priority claim. Readiness B and frozen text unchanged.

[Replay](verify-paper-i-colocated-signed-source-legs-2026-12-21.mjs): 540,225 exact integer Gram, signed-phase, noncommuting projection and repeated-cycle identities. The pressure and physical-slot argument are analytic. Internal verification only.
