# A quantized Wilson flux stable under small boxes has an explicit charged strip instability
December 19 UTC · Track A C/D1 · exact spatial compact Wilson Hessian, not a physical spectral-gap bound

The [previous coherent-flux construction](2026-12-18-wilson-null-excess-coherent-flux.md) has zero conditional excess even when *all* link variables inside any qualifying small box may change. On the very same backgrounds a charged strip of width of order the magnetic length has a negative Wilson magnetic Hessian. The negative mechanism is absent from Abelian Maxwell theory. This is a lattice variational calibration of the classical [Nielsen–Olesen instability](https://www.sciencedirect.com/science/article/abs/pii/0550321378903772), not a novelty claim or a statement about typical quantum states.

## 1. Exact compact variation away from the periodic seam

Let \(W=\sum_p(1-\operatorname{Re}\operatorname{tr} U_p/2)\). Use the quantized background \(\phi=2\pi n/(L_1L_2)>0\) with positive \((1,2)\) plaquette trace \(\cos\phi\), and the Landau representative \(U_1=1,\ U_2=D(\phi x),\ U_3=1\) off the seam, where \(D(\alpha)=\operatorname{diag}(e^{i\alpha},e^{-i\alpha})\). Center the first coordinate \(x\) so the seam is outside the support below; for \(\epsilon=\sqrt\phi\) require \(L_1\epsilon>2+\delta\) with fixed \(\delta>0\). Put \(f_x=(1-|\epsilon x|)_+\), \(X(u)=\left(\begin{smallmatrix}0&u\\-\bar u&0\end{smallmatrix}\right)\), and vary the two oriented links by left multiplication:
\[
 U_1^{(t)}(x)=e^{tX(f_x)}U_1(x),\qquad
 U_2^{(t)}(x)=e^{tX(-if_x)}U_2(x),\qquad
 U_3^{(t)}=U_3.
\]
This is periodic and constant in coordinates 2 and 3. All varying plaquettes avoid the first-coordinate seam; the other orientation plaquettes remain exactly identity because the links are constant in the third coordinate and \(U_3=1\). On a varying \((1,2)\) face, \(\operatorname{Ad}_{D(\alpha)}X(u)=X(e^{2i\alpha}u)\) moves all rotations to the left of \(D(\phi)\) with four complex increments
\[
 (v_1,v_2,v_3,v_4)=
 (f_x,-if_{x+1},-e^{2i\phi(x+1)}f_x,\, i e^{2i\phi}f_x).
\]
The \(e^{2i\phi}\) factor in the last increment is needed by the actual plaquette ordering. Direct differentiation using \(X(u)X(v)=\operatorname{diag}(-u\bar v,-\bar u v)\) gives the exact result
\[
 w''_p(0)=\cos\phi\,\big|\sum_i v_i\big|^2
              -2\sin\phi\sum_{i<j}\operatorname{Im}(v_i\bar v_j).
\]
This is the Hessian at a stationary field: charged first derivatives are traceless in the original diagonal plaquettes, and the two adjacent planar Cartan incidences of each link have opposite signs and equal \(\sin\phi\). Gauge orbit tangents therefore belong to the Hessian kernel: differentiate gauge invariance in a general direction at the critical point. A strictly negative Rayleigh direction cannot be a gauge tangent; no choice of a possibly singular orbit chart is needed.

## 2. Magnetic-length scaling and sharp sign separation of this trial

At \(s=\epsilon x\) off the finitely many hat corners, \(\sum_i v_i=-i\epsilon(f'(s)+2s f(s))+O(\epsilon^2)\), and
\(\sum_{i<j}\operatorname{Im}(v_i\bar v_j)=2 f(s)^2+O(\epsilon)\), with \(f(s)=(1-|s|)_+\). For corners the uniform Lipschitz bound gives \(O(\epsilon^2)\) for each whole Hessian summand, only \(O(1)\) summands, hence negligible after rescaling. Dividing by \(L_2L_3\epsilon\), the sum thus converges by ordinary Riemann sums to
\[
 \int_\mathbb R ((f'+2s f)^2-4 f^2)\,ds
 =2+\frac4{15}-6\frac23=-\frac{26}{15}.
\]
Here the mixed term integrates to \(-2\int f^2\); the identities \(\int f'^2=2,\int f^2=2/3,\int s^2 f^2=1/15\) are direct. The unit round tangent norm is \(2L_2L_3\sum_x f_x^2\); hence \(W''/(\phi\|\dot U\|^2)\to-13/10\). In particular for sufficiently small positive \(\phi\), taking this supported strip variation strictly lowers the magnetic action at some sufficiently small nonzero variation parameter. Reversing \( -i\) to \(+i\) gives instead the limit \(47/10\): the gradient term becomes \((f'-2s f)^2\) and the signed contact term reverses. The sign change is a charged noncommutative effect, not high-pass suppression. At fixed physical field \(B=\phi/h^2\) and mesh \(h\), the strip width is \(2h/\sqrt\phi=2/\sqrt B\), not a shrinking microscopic width. It wraps through the original other two periodic dimensions; this is not a compact cube trial or a statement about a sharp minimal patch size. In Maxwell with any fixed Abelian background the exact quadratic Hessian is \(\sum_p|d\,\dot U|^2\ge0\).

The [lattice background-field study of Levi and Polosa](https://www.sciencedirect.com/science/article/abs/pii/0920563294903336) already connects the lowest Landau mode with lattice SU(2) using external sources. The present calculation is an explicit original-action finite-lattice trial and localized-in-one-coordinate comparison to the previous conditional-minimum examples; do not infer that the instability as a physical concept is new.

## 3. Scope and next test

This shows a genuinely Wilson-specific interaction on the surviving coherent field, but not a bound on its probability, physically normalized source overlap, sign of a quantum Hamiltonian correction, correlation of retained exterior means, or the inverse-fifth spectral moment. In particular a negative classical Hessian is not a positive mass gap. Near the stationary coherent field the magnetic source has zero first variation along this direction. Any proposed decay argument still needs a quantitative ensemble-weighted link to the complete signed source, including typical rough fields and exterior transport. Do not infer rarity from a single smooth background or try to close D1 by optimizing strip constants.

[Independent numerical check](verify-wilson-coherent-flux-charged-strip-2026-12-19.mjs): 49,428 comparisons of the closed Hessian to symmetric second differences of direct complex Wilson plaquette products across five quantized sizes, four flux integers and both charged polarizations.
