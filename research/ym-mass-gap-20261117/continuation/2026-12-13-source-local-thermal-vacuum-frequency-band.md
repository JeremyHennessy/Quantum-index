# Source-local comparison of positive thermal and vacuum frequency bands

December 13, 2026 UTC · Track A, C/D1 · exact base 259bb528d58c035a63d693506d6a7147e97b5df4. Internal analytical reduction, not a stress bound. The reference [reflection crossing](2026-12-13-wilson-bounded-electric-reflection-crossing.md) showed a persistent soft finite-period line even with a real vacuum gap and bounded Wilson coupling ratios.

**Result.** An explicit frequency-majorizing filter compares a complete positive midpoint thermal band with a slightly larger vacuum band using only two-leg expectation differences in a local light cone. It needs real-time support of order \(\Omega^{-1}\log(1/\Omega)\) for any prescribed power accuracy, not global vacuum dominance or a vacuum gap. An explicit fixed-range, genuinely gapped comparator falsifies obtaining the local expectation input from a uniform vacuum gap and locality alone. For the actual compact Wilson Hamiltonian, the argument applies at fixed regulator to bounded gauge-invariant local insertions, with a precise weighted-cutoff extension for the signed source. The required source-local thermal comparison and uniform physical locality/cutoff estimates are not yet established.

## 1. Compare at the original midpoint and do not discard either leg

On a finite volume let \(H\) be the full physical Hamiltonian, \(Z_\beta=\operatorname{Tr}e^{-\beta H}\), \(\omega_\beta=Z_\beta^{-1}\operatorname{Tr}(e^{-\beta H}\,\cdot)\), and \(\omega_0\) its unique vacuum state. For a bounded self-adjoint local source \(A\), center it by its actual vacuum mean. This changes no positive-frequency matrix element. Write \(\alpha_t(A)=e^{itH}Ae^{-itH}\). The unsymmetrized positive measure is the Fourier measure of \(\omega_\rho(A\alpha_t(A))\):
\[
 \mu_{\rho,A}=\sum_{m,n}\rho_m |A_{nm}|^2\delta_{E_n-E_m},\qquad
 \nu_{\beta,A}(d\omega)=e^{-\beta\omega/2}\mu_{\beta,A}(d\omega).
\]
On \(\omega>0\), \(\nu_{\beta,A}\le\mu_{\beta,A}\) exactly, with the full Gibbs denominator. The vacuum \(\mu_{0,A}\) is on \([0,\infty)\), with no atom at zero because of uniqueness and centering. A thermal static contribution may remain on the intermediate **upper-bound** side but contributes nothing to the target band. This comparison is neither a signed subtraction of positive spectra nor an assumption that the individual hot legs have small global trace.

Use the actual truncated evolution \(\alpha_t^R\), inside the \(R\)-neighborhood of the support, with outgoing interactions removed. For \(T>0\), let
\[
 \mathcal D_{\beta,R,T}(A)=\sup_{|t|\le T}|(\omega_\beta-\omega_0)(A\alpha_t^R(A))|,\quad
 \mathcal E_{R,T}(A)=\sup_{|t|\le T}\|(\alpha_t-\alpha_t^R)(A)\|.
\]
This uses the restrictions of the **original** Gibbs and vacuum states, not Gibbs states of the truncated volume. The first term can be compared to a reduced-state norm times \(\|A\|^2\), but the explicitly normalized source-weighted form is weaker and preferable. It retains correlations of the two local factors, including any exterior-dependent mean.

## 2. Compact frequency support and logarithmic temporal span

Let \(n\ge1\) be an integer, \(\Omega>0\), and \(u_h\) be the unit-mass uniform density on \([-h,h]\) with \(h=\Omega/(2n)\). Define
\[
 f=1_{[-3\Omega/2,3\Omega/2]}*u_h^{*n},\quad
 K(t)=\frac{\sin(3\Omega t/2)}{\pi t}\left[\frac{\sin(\Omega t/(2n))}{\Omega t/(2n)}\right]^n.
\]
With \(f(\omega)=\int e^{it\omega}K(t)\,dt\), \(0\le f\le1\), it equals one on \([-\Omega,\Omega]\) and vanishes off \([-2\Omega,2\Omega]\). For \(T=4n/\Omega\),
\[
 \int_{|t|>T}|K(t)|dt\le 2^{1-n}/(\pi n),\qquad
 \|K\|_1\le L_n=(3+2\log(4n)+2^{1-n}/n)/\pi .
\]
The tail follows by integrating \(t^{-1}(2n/(\Omega t))^n\); split the remaining integral at \(1/\Omega\). No oscillatory cancellation is needed for this debit.

Positivity, exact compact frequency support, and the triangle inequality now give
\[
 \boxed{\ \nu_{\beta,A}((0,\Omega])
 \le \mu_{0,A}((0,2\Omega])
     + L_n\{\mathcal D_{\beta,R,T}(A)+2\|A\|\mathcal E_{R,T}(A)\}
     + 2\|A\|^2\,2^{1-n}/(\pi n)\ .\ }
\]
Indeed the test integrates the difference of the two full stationary correlators. On \([-T,T]\), insert \(A\alpha_t^R(A)\) and bound the remaining difference by \(2\|A\|\mathcal E_{R,T}\); outside this interval use \(2\|A\|^2\). This is a band-to-band comparison with no assumption about the vacuum band. With \(n=\lceil c\log_2(1/\Omega)\rceil\), the last term has any fixed power of \(\Omega\) if the source norm is bounded. An exponential real-time locality budget \(C\|A\||S|\exp[-\kappa(R-vT)]\) gives the same sort of error by choosing \(R=vT+\kappa^{-1}O(\log(1/\Omega))\). This identifies an actual local light-cone region and the required tolerance. For example, a *separately proved* source-local estimate \(C\|A\|^2(1+R)^d e^{-m\beta}\) with regulator-uniform physical constants is then paid by a sufficiently large logarithmic \(\beta\) at each \(\Omega\). It is not a result at a prescribed fixed \(\beta\) or a license to reorder limits.

For a self-adjoint unbounded source with finite equilibrium second moments, choose a bounded local vacuum-centered \(A_b\) and write \(r_\rho=\omega_\rho((A-A_b)^2)^{1/2}\). The square root of each positive spectral-band weight is a seminorm with respect to the vector of actual weighted matrix elements. Because \(e^{-\beta\omega/2}\le 1\) for positive frequencies, the thermal square root for \(A\) differs from the one for \(A_b\) by at most \(r_\beta\); the vacuum analog differs by at most \(r_0\). Thus with \(\mathcal B_b\) denoting the last two (error) terms in the boxed bound applied to \(A_b\),
\[
 \sqrt{\nu_{\beta,A}((0,\Omega])}
 \le \sqrt{\left(\sqrt{\mu_{0,A}((0,2\Omega])}+r_0\right)^2+\mathcal B_b}+r_\beta.
\]
This weights both actual ensembles before using a cutoff; small absolute clipping error outside this source norm would not suffice.

At fixed spatial regulator in the ordered time-continuum SU(2) Wilson Hamiltonian, each unbounded kinetic Casimir is a link onsite term and each magnetic plaquette interaction is bounded. Passing to the onsite interaction picture preserves supports and the norm of each bounded plaquette term. The local dynamics comparison then follows from the usual finite-range Lieb–Robinson argument for bounded time-dependent interactions; see [Nachtergaele–Sims–Young, §3.1/Theorem 3.1 and §3.2](https://arxiv.org/pdf/1810.02428#page=20). The finite-volume tensor-link statement can be restricted to the invariant Gauss subspace for these gauge-invariant marks and truncations, without discarding states from the physical Gibbs trace. This step does **not** establish mesh-uniform physical Lieb–Robinson speed; the naive bound pays the norm of the magnetic interaction. At nonzero momentum or for local source support, one must not replace the full local signed kinetic insertion by the bounded zero-momentum magnetic representative without a separate identity. The cutoff terms make this boundary explicit. [Kliesch et al., exact generalized-covariance perturbation formula and high-temperature locality](https://arxiv.org/abs/1309.0816) supply different known state-stability inputs, not the low-temperature source-local debit here.

## 3. A fixed-range uniformly gapped obstruction to the local state premise

Take a periodic chain with a one-dimensional black site and a white site with \(g\ge2\) internal copies of a two-level site. Each mismatched tag bond costs \(J=1\); a fixed site costs one if white; within a white site the upper level costs \(\tau>0\). All nonzero terms have fixed range, the Hamiltonian is diagonal, and the only zero vector is all black. Any mixed tag configuration has at least two walls and every all-white configuration pays the pin. Thus the global gap is at least one, uniformly in chain length and \(\tau\). Independent volume-extensive black spectators are not needed.

At inverse temperature \(\beta\) integrate the internal white levels, giving activity \(z=g(1+e^{-\beta\tau})\) and symmetrized tag transfer
\[
 T=\begin{pmatrix}1&e^{-\beta}\sqrt z\\ e^{-\beta}\sqrt z&z\end{pmatrix}.
\]
The pin inserts one strictly positive diagonal factor \(\operatorname{diag}(1,e^{-\beta})\). At a site whose distance from the pin in both directions tends to infinity, the Perron projection for each segment removes the single pin from its local conditional. The limiting white probability is
\[
 p_w=\tfrac12\left(1+\frac{z-1}{\sqrt{(z-1)^2+4z\,e^{-2\beta}}}\right)\longrightarrow1 ,
\]
whereas the vacuum is black with probability one. For the bounded local \(A=P_{\rm white}X\) (flip the two levels in each copy), the vacuum band is zero and the thermal positive line at \(\omega=\tau\) has midpoint weight \(p_w/[2\cosh(\beta\tau/2)]\). It tends to \(1/2\) as \(\tau\to0\) with any \(\beta=c\log(1/\tau)\), after the volume limit just used. At every finite volume the uniquely selected vacuum remains separated by at least one. This obstructs replacing the two-leg local thermal input by a spectral gap plus finite-range dynamics, even while using the original thermal normalization. It is a fixed interaction family with a single pin, not a homogeneous Wilson counterexample. Maxwell and log-soft vacuum spectra still obstruct deducing a power bound directly from this comparison: their actual vacuum band remains on its right-hand side.

The [verification fixture](verify-source-local-thermal-vacuum-frequency-band-2026-12-13.mjs) tests the exact compact filter shape by independent Irwin–Hall integration, the absolute time-tail bound, and the chain transfer and soft-line weights against direct tag enumeration. No continuum order, stress inverse-\(5/2\) summability, null exclusion, or dense-family gap follows. Next estimate \(\mathcal D_{\beta,R,T}\) in the actual Wilson source norm or prove a sharper physical-scale propagation comparison and check it against the pinned-tag obstruction; do not count a local analyticity or bare gap statement as this input.
