# Spectral deletion preserves energies but not the infrared weight of a signed source

December 18, 2026 UTC · Track B theorem-level scope audit; Track A D1 negative control. Compare [frozen Theorem 2](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion), the [Ritz priority audit](RELATIVE-LOW-BAND-PRIORITY-2026-12-10.md), and the [native versus product-subdivision audit](PAPER-I-NATIVE-SUBDIVISION-ZENO-PRIORITY-2026-12-18.md). This is a different obstruction: no subdivision, no clock change, no loss of the vacuum, no sign error and no thermodynamic ambiguity. A strictly positive symmetric transfer with small deleted angle and small same-clock signed readout error can acquire an inverse-fifth-divergent source after compression, even while its true light energy is preserved to relative o(1).

## A. Exact positive-transfer construction

In a four-point position space with Euclidean inner product take orthonormal eigenvectors
\[
 v_0=(1,1,1,1)/2,\quad v_1=(1,1,-1,-1)/2,\quad
 v_2=(1,-1,0,0)/\sqrt2,\quad v_3=(0,0,1,-1)/\sqrt2 .
\]
Let the one-step transfer A have respective eigenvalues \(1,l,r,z=(1,1-h,1/4,h^4)\), with \(0<h\le1/16\). It is strictly positive as an operator and entrywise: cross-block entries are \((1-l)/4\), and within either two-site block entries are \((1+l)/4\) plus or minus \(r/2\) or \(z/2\). The row sums are one. Use the unmodified, real, position-diagonal signed mark \(F=\mathrm{diag}(1,-1,0,0)\). It sends the shared vacuum to \(v_2/\sqrt2\), and has zero expectation. Its original positive vacuum spectrum has exactly one line, at energy \(-\log r=\log4\) in units where the native clock step is one. Positivity of the full transfer kernel gives \(|A^i F A^j|\le A^{i+j}\) entrywise for every chosen pair of blank clearances; the source is not varied with h.

Let P project onto \(p=h v_1+h v_2+v_3\), Q=1−P, and \(C=QAQ\) on the retained space (extend by zero when comparing positive powers). The top eigenvector and eigenvalue are unchanged. On the complete top-three original band and hence every smaller top band, \(\|P\Pi\|\le\sqrt2h\). For every integer \(\ell\ge1\), the rank-one product has one singular value,
\[
   \|P A^\ell\|_{S_q}
   =\sqrt{(h^2l^{2\ell}+h^2r^{2\ell}+z^{2\ell})/(1+2h^2)}
   \le 2h,\qquad 1\le q\le\infty.
\]
Since \(\mathrm{Tr}\, A^N\ge1\), the same normalized bound holds at every N and admissible blank length, including all period/length compatibility cases required by the frozen theorem. The exact signed-window comparison then has additive O(h) error per inserted blank cut. Constants are fixed across the family. This is an abstract comparator satisfying the operator and signed-envelope consequences, **not** a realized partial-color projection of the Wilson law.

## B. Light source leakage despite relative energy preservation

Let \(\mu\) be the highest retained eigenvalue on the vacuum complement. A unit eigenvector there satisfies \((A-\mu)v=\alpha p\); it is the secular root between r and l. Put \(t=l-\mu\). Then
\[
 \frac{h^2}{t}-\frac{h^2}{l-t-r}-\frac1{l-t-z}=0.
\]
On \(t\in[h^2/4,2h^2]\) the expression is strictly decreasing, positive at the left endpoint and negative at the right: \(l-t-r>1/2,\ l-t-z>1/2\) on that interval, and the last reciprocal is at least one. Hence \(t\asymp h^2\) genuinely, and the relative physical light-energy error is \(O(h)\) because both energies are \(\asymp h\). If \(v_i\) here denotes the coefficient of the retained eigenvector in the displayed basis, then its ratios satisfy
\[
 |v_2/v_1|=t/(\mu-r)\asymp h^2,\qquad
 |v_3/v_1|=t/[h(\mu-z)]=O(h).
\]
Thus \(|v_1|\ge 1/2\), and the unchanged compressed source \(QFQ\) evaluated against the unchanged vacuum has a genuine O(h⁴) line with two-sided constants (specifically at least \(h^4/128\)) at energy \(-\log\mu\le3h\). The original mark had no such line. On (0,1] the compressed inverse fifth is at least \(1/(128\cdot3^5 h)\); the original inverse fifth there is zero. This is a one-soft-line example of a controlled energy becoming visible to the mark, not an unretained eigenvalue or a change of observable on the surviving states. One can choose h exponentially small in an independent mark count; additive errors can be exponentially small while the inverse moment increases.

The effect persists despite comparison of the **fully** compressed native period at any positive integer gaps. Indeed, minimax on the three-band projection gives lower Ritz bound \(r-O(h^2)\) for the third retained eigenvalue, and its unit eigenvector is O(h) from \(v_2\): Qv₂ is O(h) away and its overlaps with the recovered vacuum and light vector are zero and O(h²), respectively. On positive powers the old \(v_3\) mode has norm at most \(h^4\). For the light eigenvalue use \(\sup_{\ell\ge1}\ell l^{\ell-1}\le C/h\) with the O(h²) eigenvalue error, and use a constant bound for the other retained nonvacuum eigenvalue bounded away from one. Together with the eigenvector differences this gives \(\sup_{\ell\ge1}\|C^\ell-A^\ell\|\le Ch\). Telescoping finitely many bounded marks between such gaps and using the common vacuum lower bound on both partition functions gives normalized signed trace error O(h) uniformly in all positive integer periods/gaps, for each fixed number of marks. No error estimate uniform in the number of marks is asserted. Even this strong same-clock additive statement does not pay weighted low-frequency source recovery.

## C. Manuscript classification and decision

* [Knyazev–Argentati, §§2.3–2.4, Thms. 2.3–2.4 and Eqs. (2.8)–(2.9)](https://arxiv.org/pdf/math/0701784#page=7) provide angle-based Ritz and weak log-majorization controls. The frozen theorem’s abstract energy-preservation step is a direct consequence of standard spectral comparison after the Wilson-specific angle has been obtained. These are eigenvalue comparisons, not comparisons in the singular weighted source norm. The model above satisfies the former while violating the latter; it adds a checkable nonimplication, not a claim of originality for Rayleigh–Ritz or min–max.
* [Draper–Gupta, §3.2 Eqs. (47c)–(48)](https://arxiv.org/html/2610.23681v1#S3.SS2) supply actual site-seam character sampling at a fixed transfer and its character weights. This is not itself the isotropic compact midpoint, simultaneous **proper-subset** soft count and source-clearance estimate across the original period. Preserve the positive-kernel and retained-volume hypotheses of the frozen theorem; general abstract truncation cannot establish those quantitative Wilson inputs. Their priority remains unresolved after this audit, not established by the comparator.
* The paper can claim its actual finite-regulator deletion **with** an additive same-period signed trace comparison and whole-band physical eigenvalue comparison, conditional on its precise Wilson estimates. It should not claim that their union preserves the inverse fifth, a low-transition weight, or physically normalized infrared decay. This was not a claim of the frozen text, which is unchanged. The candidate Wilson proof still requires a frequency-relative estimate for the source error near soft transitions (e.g. summable \(\sum_j \eta_j^{-5}\|\Pi_{[\eta_j,2\eta_j]} e_{\rm source}\|^2\) plus a corresponding effective spectral identification), or an unchanged-transfer estimate. Repeated generic angle/determinant refinement will not replace this.

[Exact arithmetic fixture](../verify-positive-transfer-low-band-source-leakage-2026-12-18.mjs) cross-checks 6,615 matrix, row-sum, secular-bracket and reciprocal lower-bound comparisons over dyadic h. It does not approximate the Wilson spectrum or act as peer review. The comparator is compatible with a gapped visible original source and a hidden neutral light state, and ground energy and native normalization are preserved. Neither the physical stress moment nor any common mass gap is established. Manuscript readiness remains B.
