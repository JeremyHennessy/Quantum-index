# A single spatial plaquette defeats the balanced tilted magnetic budget

December 11, 2026 UTC · Track A D1 · base b3b457e216a30c8c2e4c765e894de621012429dc.

**Result.** In the original isotropic compact SU(2) Wilson law on a periodic \(L^4\) torus (\(L\ge3\)), the exponential magnetic moments required by the preceding same-period logarithmic bound cannot be bounded uniformly in the weak-coupling parameter, **even for one spatial plaquette**. A flat spatial holonomy lets the charged covariant curl concentrate *strictly more* than half its squared norm on that plaquette. We construct a true nonflat compact field with \(2D_p-\sum_qD_q\ge c L^{-8}\), then integrate an open neighborhood under the unchanged Wilson law. The resulting tilted second moment grows at least as \(c_L\exp(c'\beta/L^8)\) at fixed \(L\). This disproves a uniform moment route to the desired estimate; it does not prove a large signed stress response or imply anything about a physical mass threshold.

## 1. Exact leverage of a charged spatial face

Write \(V=L^4\), \(D_q=1-\tfrac12\operatorname{ReTr}U_q\) and \(S=\sum_qD_q\), summing each unoriented temporal or spatial Wilson face once. Use the time direction 4. Set the flat link \(G_1=\mathrm{diag}(e^{i\phi/(2L)},e^{-i\phi/(2L)})\) in spatial direction 1 and \(G_2=G_3=G_4=I\). This has exactly zero plaquette action, with adjoint holonomy \(e^{i\phi}\) on the two real charged Lie-algebra directions orthogonal to the Cartan axis. A periodic gauge rotation cannot remove the nontrivial adjoint holonomy. This is an allowed field in the ordinary Wilson integral with periodic boundary conditions, not the fixed magnetic 't Hooft flux sector assessed in the [earlier reference audit](2026-12-10-twisted-wilson-fiber-haar-obstruction.md). Regard those two real directions as one complex coordinate and set \(U_j(x;t)=\exp(t A_j(x))G_j\) with \(A_j\) in that plane. The first derivative of the plaquette at this actual flat background is the covariant curl, with multiplier \(w_i A_j-w_j A_i\) on a \(ij\) face, where
\[
 w_i(k)=e^{\,i(2\pi k_i+\phi\,1_{i=1})/L}-1,\qquad s_i=|w_i|^2,\qquad k\in(\mathbb Z/L\mathbb Z)^4.
\]
This follows by differentiating all four link factors; it is not an independent-plaquette or an uncharged Gaussian approximation to the ensemble.

Let \(\Pi\) be orthogonal projection onto the range of this curl in the unweighted spatial-and-temporal face norm. At each nonzero \(w\), \(d^*d=|w|^2I-ww^*\), so that \(\Pi=dd^*/|w|^2\). For a unit delta on the spatial \(12\) face \(p\), it follows that the leverage
\[
 \alpha=\langle e_p,\Pi e_p\rangle=
   V^{-1}\sum_k\frac{s_1+s_2}{\sum_i s_i}
   =\frac{1+2b_1}{3},\qquad b_1=V^{-1}\sum_k\frac{s_1}{\sum_i s_i}
\]
for \(0<\phi<2\pi\). The last equality uses the remaining exact symmetry of directions \(2,3,4\). At zero twist the zero-amplitude mode is absent; isotropy then gives \(b_1(0)=(V-1)/(4V)\) and \(\alpha(0)=(V-1)/(2V)\).

Compare \(b_1(\phi)\) with \(b_1(0)\) by first fixing \(H=s_2+s_3+s_4\). At \(H=0\), a nonzero twist adds exactly one term equal to 1. At \(H>0\) the sum in \(k_1\) has the form \(L-LH g_H(\phi)\), where by the convergent geometric Fourier series
\[
 \begin{split}
 \kappa&=2\operatorname{arsinh}(\sqrt H/2),\quad r=e^{-L\kappa},\\
 g_H(\phi)&=\frac1L\sum_{k_1}\frac1{H+2-2\cos((2\pi k_1+\phi)/L)}
       =\frac{1}{\sqrt{H(H+4)}}\,\frac{1-r^2}{1-2r\cos\phi+r^2}.
 \end{split}
\]
Indeed the coefficients of the original reciprocal are \(e^{-|m|\kappa}/\sqrt{H(H+4)}\), and averaging selects multiples of \(L\). Therefore \(g_H(\phi)\le g_H(0)\), and hence
\[
 \boxed{\displaystyle \alpha(\phi)\ge \frac12+\frac1{2V}.}
 \tag{1}
\]
The inequality is strict at each nonzero twist, even beyond the displayed lower bound. It has the correct order in volume: for \(k_\perp\ne0\) with shortest integer representatives, \(L\kappa\ge c|k_\perp|\), \(L\sqrt H\le C|k_\perp|\), and \(r\) is bounded away from one. Thus \(LH[g_H(0)-g_H(\phi)]\le C|k_\perp|e^{-c|k_\perp|}\), summable independently of \(L\). This gives \(\alpha(\phi)\le 1/2+C/V\). In particular the leverage excess is a finite-volume holonomy effect, not an order-one modification of the linearized infinite-volume law.

## 2. A true compact tilted-action witness, with a uniform Taylor bound

Take \(\phi=\pi\) and \(dA=\Pi e_p\), using the minimum-norm inverse on the orthogonal complement of the covariant gradients. Then
\[
  \|dA\|_2^2=\alpha,\qquad (dA)_p=\alpha,\qquad
  \|A\|_2^2\le V^{-1}\sum_k |w(k)|^{-2}\le C .
\]
For the last bound use the shifted momentum \((k_1+1/2,k_2,k_3,k_4)\) with shortest periodically wrapped components. It has radius at least \(1/2\), and the contribution of radius \(j\) is bounded by \(C L^2(1+j)^3/(1+j)^2\) before division by \(V\), using unit-thickness shell counts (or one dyadic shell at a time). Summing to \(O(L)\) gives the asserted uniform estimate.

For every real \(t\) a constant Cartan conjugation by a half-turn in the charged plane fixes each \(G_i\) and takes \(A\) to \(-A\). Each gauge-invariant \(D_q(t)\) is even, not just their sum. The exact fourth derivative of the product of unitary link factors has norm at most \((\sum_{e\in q}\|A_e\|)^4\). Summing these bounds costs at most \(4^3\cdot6\sum_e\|A_e\|^4\le C\), since an edge lies in six faces and \(\|A\|_2\) is uniformly bounded. There are no shrinking-neighborhood constants in this Taylor bound. With the usual SU(2) norm in which a unit imaginary quaternion squares to \(-I\), \(D_q(t)=\tfrac12 t^2 |(dA)_q|^2+O(t^4)\). Consequently
\[
 2D_p(t)-S(t)=\tfrac12 t^2\alpha(2\alpha-1)+O(t^4)\ge t^2/(4V)-C t^4.
\]
Choose \(t^2=\eta/V\) with a sufficiently small positive universal \(\eta\). This proves the stated \(2D_p-S\ge c/V^2\) on an actual periodic, nonflat compact configuration. Its plaquette deficit is strictly positive since \(S\ge D_p\). More generally, for each fixed twist, every tilt \(m>1/\alpha\) already produces strictly positive \(mD_p-S\) near this flat configuration in the same chosen direction; the numerical fixture finds \(\alpha(\pi)=233/455\) **exactly** at \(L=3\).

## 3. Consequence for the original-period residual budget

The [positive transfer construction](https://bib-pubdb1.desy.de/record/396349) identifies spatial multiplication in the real \(L\)-step thermal trace with its expectation in the original finite Wilson measure. In the normalized Haar convention the latter has density \(Z_\beta^{-1}e^{-\beta S}\) and \(0<Z_\beta\le1\). By continuity the witness has an open Haar neighborhood (positive mass \(h_L\)) on which \(D_p\) is positive and bounded away from zero and \(2D_p-S\ge c/(2V^2)\). No conditioning on the holonomy, changing strengths of physical factors, removing Gauss projection, projecting out the nonflat states, or replacing the Wilson integral by its Hessian is done in the moment comparison.

In the [logarithmic remainder comparison](2026-12-11-wilson-log-kinetic-magnetic-remainder.md), choose just the one-face decrement \(W=-\beta D_p\) at a spatial slice. The formed allowance is
\[
 P=\min((e^{\beta D_p}-1)^2,e^{\beta D_p}-1).
\]
For sufficiently large \(\beta\) this has \(P^2\ge\tfrac14e^{2\beta D_p}\) on the neighborhood, so
\[
 \mathbb E_{\beta,L}[P^2]\ge \tfrac14 h_L\,\exp(c\,\beta/(2V^2)).
 \tag{2}
\]
The same lower bound applies when \(W\) is any sum of Wilson spatial face factors containing \(p\), by monotonicity. Centering the bare deficit by a scalar \(o(1)\) as \(\beta\to\infty\) at fixed \(L\) does not remove the strictly positive exponential rate on the open neighborhood. The generator and the matched one-step algebra from the earlier proof are not contradicted.

In the previous bound (3), the exponents \(p_*,q_*\) satisfy \(1/p_*+1/q_*=1/2\) and thus at least one of \(p_*/2,q_*/2\) is at least 2. For any fixed asymmetric split, the other moment cannot be exponentially small: take a near-flat open set on which \(D_p>0\) and \(|mD_p-S|<\epsilon\), for the relevant fixed \(m>0\), and apply the same argument there before letting \(\epsilon\downarrow0\). Combined with (2) and monotonicity of \(L^m\) norms under the unchanged probability law, the absolute moment allowance in (3) grows exponentially at fixed \(L\). Moving blanks within the same fixed period does not repair this debit.

## 4. Controls, scope, and pivot

- **Maxwell benchmark.** In the untwisted Gaussian curl at the same finite \(L\), the one-component variance of \(\sqrt{\beta}(dA)_p\) is \((V-1)/(2V)\). Its corresponding second exponential moment is \(V^{1/2}\), from the elementary centered Gaussian-square integral (three free independent color copies give \(V^{3/2}\)). Even that main comparator lacks a **volume-uniform** bound of the required type, while the actual compact non-Abelian flat-holonomy construction gives exponential growth at fixed volume. A free, untwisted replacement erases that property.
- **Rare-field and non-Abelian controls.** The actual perturbation is in a color plane rotated by the spatial holonomy; the full cubic-free expansion is enforced by conjugation, not by replacing the action with an Abelian theory. The open neighborhood can be tiny, and the lower rate \(c L^{-8}\) can be small. It is **not** a physical-limit asymptotic along \(L\to\infty\), \(\beta\sim\log L\), nor an estimate of ordinary typical thermal energy. No assumption about a global mass or an isolated vacuum spectrum is made.
- **Unpaid source coherence.** The exhibited explosion is in a *positive absolute upper-bound budget* for a signed source comparison, not a lower bound on the signed logarithmic remainder, the native trace, its Bohr-frequency shell, or the exterior-mean covariance. A change of the matching direction still leaves the [actual isotropic spatial sign debt](2026-12-11-wilson-log-kinetic-magnetic-remainder.md). Neither this calculation nor the matched-motion algebra decides the inverse-\(5/2\) moment, neutral channel transmission, hidden light states, logarithmically improved gapless spectra, or a common physical mass gap.
- **Next work.** Do not continue assuming a uniformly integrable global exponential magnetic decrement at its balanced power. A viable next test uses the unchanged signed source with explicitly lower tilt or avoids exponential magnetic pricing entirely (e.g. finite-range conditional response and its retained exterior mean). Any fractional-decrement method must separately prove that recombination pays the actual physical source normalization, not rely on a new exponent that ignores coherent accumulation.

[Reproduction script](verify-wilson-twisted-spatial-tilt.mjs): 75 Fourier/geometric-resolvent checks, 18 independent point/norm curl checks, 18 true compact quaternion action tests with opposite perturbations, and exact rational arithmetic for \(L=3,\phi=\pi\). The proof, not the finite checks, gives the inequalities; separate referee and originality review remain open.
