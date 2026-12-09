# The Wilson bridge triangle test: exact endpoint differences gain low-frequency suppression

December 9 UTC · Track A C/D1. The [private-block result](2026-12-09-wilson-private-corridor-block-midpoint.md) left a low active-link-order remainder in the original path norm. Low-order norm alone does not decide what survives in physical transfer. This note isolates the exact surviving two-endpoint object, gives a quantitative test for a time-odd detuning factor in the original thermal period, and shows why the time-even native sector is not removed by that gain.

## Actual two-endpoint quotient

Use the finite-volume [positive physical Wilson transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf), \(A=T/\|T\|\), time step \(a_t\), \(Z_N=\mathrm{Tr}A^N\), and an \(\ell\)-step path insertion \(G\) as in the preceding report. Work with the gauge-invariant boundary configuration quotient and its reference Haar pushforward. The one-step Wilson kernels (with the gauge integrations of physical transfer) are strictly positive finite kernels; all endpoint densities below thus have full reference support up to null sets. There is no assumption of a gap in a field-theory limit.

Let \(x\) be the initial and \(y\) the final physical boundary configuration of the block, and set \(m_G(x,y)=\mathbb E[G\mid x,y]\) under the *actual* pinned Wilson bridge. The conditional path inside the block given its boundaries does not depend on the complementary arc, because the full action factors into the transfer kernels with the same boundary weighting. Consequently
\[
   B_G(y,x)=A^\ell(y,x)m_G(x,y).
\]
In particular \(B_G=0\) if and only if \(m_G=0\) almost everywhere, and every midpoint-normalized physical matrix element is unchanged by supplying \(m_G\) instead of \(G\). An exact local conditional innovation strictly inside the block is in this kernel: its conditioning retains both endpoints, so the tower property applies. This is the transfer version of the previously used [interior conditional elimination](2026-12-03-wilson-interior-staple-moment-elimination.md), not a new one-link moment hierarchy.

At the original period let
\[
 d\nu(x,y)=Z_N^{-1} A^\ell(y,x) A^{N-\ell}(x,y)\,dx\,dy.
\]
This is the actual symmetric one-block endpoint marginal. In the reflected product \(C_{\ell,s}\) from the preceding report one may replace both insertions by their respective bridge means. Conditional averaging is within the two strictly disjoint interiors, not independence of the whole blocks. The two reflected marginals coincide, so Cauchy–Schwarz and the original-period forward weight comparison give
\[
 \mathcal W_w(b_G)^{1/2}
 \le e^{(\ell+s)a_t\Omega/2}\sqrt{\|w\|_\infty}\,\|m_G\|_{L^2(\nu)}
 \quad (s\ge0,\ N\ge2\ell+s).                                      \tag{1}
\]
Here \(b_G(n,m)=(\lambda_n\lambda_m)^{-\ell/2}(B_G)_{nm}\) is only a spectral array on positive transfer support. No cutoff on high common energies is imposed.

## Triangle defect and exact detuning gain

Write \(m=m^++m^-\) for its symmetric and antisymmetric endpoint parts. Use any fixed reference probability \(\pi\) on the same gauge-invariant configurations for which the bounded averages exist (e.g. the normalized one-slice law at this actual period). Put
\[
 f(x)=\int m^-(x,z)\,\pi(dz),\quad
 \tau(x,y,z)=m^-(x,y)+m^-(y,z)+m^-(z,x).
\]
By antisymmetry,
\[
 m(x,y)=m^+(x,y)+f(x)-f(y)+R(x,y),\quad
 R(x,y)=\int\tau(x,y,z)\,\pi(dz),
\]
and \(\|R\|_{L^2(\nu)}\le\|\tau\|_{L^2(\nu\otimes\pi)}\) by Jensen. The extra \(z\) average is a reference integral for a certificate, **not** an assertion that three physical slices factor. This is a usable defect test: exact zero cycle defect is sufficient for the odd part to be an endpoint difference on the supported law; no global inverse of a Markov kernel is used.

The insertion for that endpoint difference is exactly \(A^\ell M_f-M_fA^\ell\). Therefore the midpoint array for any pair of positive transfer eigenvalues obeys
\[
 b_{\rm difference}(n,m)
 =-2\sinh\!\big(\ell a_t(E_n-E_m)/2\big)\,(M_f)_{nm}.                \tag{2}
\]
The factor is small in the **difference**, even when both energies are high. This is distinct from the [December 7 vacuum Doob magnetic coboundary](2026-12-07-wilson-magnetic-endpoint-coboundary-gain.md), which concerns the *multiplication* source \((I-P^m)g\), gets a bound in **common** low energies, and explicitly leaves near-degeneracy open. Here it is the oriented difference of **two endpoints of a Wilson path**, with no small common-energy assumption.

Let \(\overline m^+=\int m^+d\nu\); its constant bridge insertion is a scalar multiple of \(A^\ell\) and is invisible on strictly forward differences. By symmetry of \(\nu\), \(R\) is orthogonal in *path-endpoint* norm to \(m^+-\overline m^+\). Applying (1), (2) and the spectral triangle inequality yields
\[
\begin{split}
 \mathcal W_w(b_G)^{1/2}
 &\le 2\sinh(\ell a_t\Omega/2)\,\mathcal W_w(M_f)^{1/2}\\
 &\quad+e^{(\ell+s)a_t\Omega/2}\sqrt{\|w\|_\infty}
       \sqrt{\,\|m^+-\overline m^+\|_{L^2(\nu)}^2+
                    \|\tau\|_{L^2(\nu\otimes\pi)}^2\,}.                         \tag{3}
\end{split}
\]
Orthogonality is not assumed in the forward spectral array. If \(\ell a_t\) stays bounded, the exact endpoint piece has a first-order vanishing amplitude in frequency. In particular \(w(\omega)=\omega^{-2}\mathbf 1_{(0,\Omega]}\) is bounded **after** inserting (2) for that piece: \((2\sinh(L\omega/2)/\omega)^2\le L^2\cosh^2(L\Omega/2)\) for \(L=\ell a_t\). Its thermal multiplication norm is bounded by \((\mathrm{Tr}\,A^N M_f^*M_f/Z_N)^{1/2}\) at the same period. Thus the exact piece pays this concrete inverse-frequency test on pages with a uniform source norm; (3) does not pay a singular weight for the residual and claims no full stress-trace inverse moment.

## Straight even magnetic witness and next decision

A real, canonical spatial fundamental plaquette function \(v(x)\) on a nonaliasing lattice is gauge invariant and nonconstant across the physical quotient. Place it at the strict center of an even-width block \(\ell=2r\). Then \(B=A^r M_v A^r\) and \(b_B(n,m)=(M_v)_{nm}\) exactly. Its bridge mean is real and reflection-even. Its odd triangle defect vanishes trivially. Nevertheless \([A,M_v]\ne0\): the commutator kernel is \(A(y,x)(v(x)-v(y))\), nonzero in the strictly positive kernel on a set of positive measure. Self-adjointness of \(M_v\) implies some nonzero **forward** entries at unequal energies. This is an actual Wilson witness that a vanishing odd cycle test does not eliminate the even spectrum; it is not a uniform lower bound at low detuning. By contrast the local innovation of the same midpoint plaquette after averaging one strict-interior link is exactly null on *all* physical pairs. Thus the path low-active-order obstruction from the preceding report by itself supplies neither positivity nor smallness of that physical remainder.

The next diagnostic must compute the symmetric bridge component and any genuine antisymmetric orientation of the selected normalized native source in the original law. If the actual source is reflection-even under the qualified midpoint convention, do not spend more cycles seeking its bound from an odd coboundary. The symmetric remainder, long-scale energies, normalization and shared neutral contributions remain. This result does not establish the inverse-5/2 moment, a common threshold, a mass gap, or manuscript readiness.

[Checks](verify-wilson-bridge-triangle-detuning.mjs) verify the triangle algebra, weighted orthogonality, same-period frequency factors, a noncommuting symmetric midpoint, and exact bridge-null innovations in strictly positive finite comparator kernels. The actual Wilson even witness is analytical; comparator fixtures are not Monte Carlo or a referee decision.

Fixture counts: 19488 triangle evaluations, 19488 exact-form amplitude comparisons, 3654 forward window comparisons, 1218 weighted cycle/orthogonality checks, 672 symmetric kernel checks, and 672 bridge-null examples. These are finite numerical/algebraic checks rather than rigorous interval bounds.
