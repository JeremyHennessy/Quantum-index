# Classifying null-cone weight of the conserved stress tensor

**2026-12-01. A conditional continuum spectral consequence of the pinned stress construction, not a construction or a gap theorem.**

The [earlier trace argument](https://github.com/JeremyHennessy/Quantum-index/commit/2518507a) excludes a null contribution to the trace and bounds its massive low-energy weight. A different test concerns the full symmetric stress: which massless content could it see, and can one remove that content without losing its entire massive spin-two channel? Use the covariance, symmetry, conservation and positivity of the vacuum stress two-point function; covariance and conservation are explicit in the pinned [EveryPhase Force interface](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Implement.lean#L78-L91). The deductions below concern a vacuum sector with the usual positive Lorentz-covariant spectral representation. They do not independently establish the pinned existence construction.

## Only longitudinal scalar weight is possible away from the null tip

Restrict the positive matrix spectral measure of the tensor components to the single forward null orbit \(p^2=0,\ p\ne0\). Use its covariant density with respect to the invariant orbit measure \(d^3\mathbf p/(2|\mathbf p|)\), equivalently the positive form transported from one point by covariance. At fixed \(p\), the little group acts unitarily on the range of this positive matrix: the covariance relation \(DMD^*=M\) makes \(M^{-1/2} D M^{1/2}\) unitary on the support (inverses mean support inverses). This space is finite dimensional since the original tensor has ten components.

The commuting null translations \(\mathbb R^2\) in the little group consequently have a finite set of joint characters. Little-group rotations act continuously on this finite set by rotating the character vectors, so all those vectors are zero. Thus null translations must act as identity on the support of the tensor spectral matrix. In a null basis \((p,n,e_1,e_2)\) conservation first removes all terms with an \(n\) factor, since \(p\cdot n\ne0\) and \(p\cdot e_i=p^2=0\). The remaining symmetric tensors have the form
\[
 a\,p p+\sum_i b_i(p e_i+e_i p)+\sum_{ij}C_{ij}e_i e_j.
\]
A null translation fixes \(p\) and sends \(e_i\) to \(e_i+u_i p\). Invariance for all \(u\) forces \(C=0\) by the mixed terms and then \(b=0\) by the coefficient of \(p p\). Hence any actual stress null-orbit weight is of the form a nonnegative multiple of \((p p)\otimes(p p)\); neither independent transverse tensor weight nor a trace contribution is possible there. This does not exclude a scalar null mode: an improvement tensor of the form \((\partial_\mu\partial_\nu-\eta_{\mu\nu}\Box)\phi\) illustrates the allowed tensor structure if such a massless scalar exists.

## An exact local probe retaining both massive channels

Define the derivative probe
\[
 J_{\alpha\mu\nu}=\partial_\alpha T_{\mu\nu}-\partial_\mu T_{\alpha\nu}.
\]
It kills the longitudinal null weight and all \(p=0\) contributions. It does not assume the stress has no massless weight. At rest on any positive invariant-mass shell \(s\), conservation implies only \(T_{ij}\) is nonzero there and \(J_{0ij}=i\sqrt{s}\,T_{ij}\). Thus the full \(J\) component family detects the same strictly positive massive invariant-mass supports as the full stress family, including the spin-two part that the ordinary trace can miss. A fixed component or a specially chosen smear need not detect every shell.

For clarity, normalize the rest-frame scalar and spin-two positive measures \(a(ds),b(ds)\) by the orthogonal trace and traceless projectors on symmetric spatial tensors, as in the standard [massive stress spectral decomposition](https://arxiv.org/abs/2012.08538). In a moving frame write \(P_{\mu\nu}=-\eta_{\mu\nu}+p_\mu p_\nu/s\) with time-positive metric. The boosted \(T_{00}\) diagonal spectral weight has coefficient \(P_{00}^2(a+2b)/3\), since \(P_{00}=|\mathbf p|^2/s\). On a fixed nonzero spatial momentum annulus before taking any small-energy limit, local finiteness and positivity of the \(T_{00}\) measure therefore require
\[
 \int_{0<s\le1} s^{-2}(a+b)(ds)<\infty.
\]
There is no cancellation between the two positive massive channels in this bound. For a fixed test of \(J\), the portion with energy \(E\le u\ll1\) has shell-volume factor \(O(u^2)\), absolute tensor coefficient bounded by \(C u^4/s^2\), and \(O(u^2)\) from two derivative amplitudes. Since the exact null and zero terms were removed, its positive spectral measure obeys
\[
 \nu_J([0,u])\le C u^8 \int_{0<s\le u^2} s^{-2}(a+b)(ds)=o(u^8).
\]
A fixed nonzero spatial difference improves that to \(o(u^{10})\); a fixed centered difference of the resulting continuum time-Laplace correlation inserts another \(O(E^2)\) near zero. Thus the corresponding fixed-space-differenced and time-curved continuum correlation is \(o(t^{-12})\), for fixed smears with finite vector norm and any fixed positive time step. These are bounds at fixed continuum test geometry. They are not estimates of finite-period Bohr weights or a uniform lattice stress renormalization comparison.

This probe cleanly distinguishes a possible scalar null improvement from arbitrarily light **positive** invariant mass visible to the stress. The latter remains unexcluded, and states invisible even to the full stress family remain outside this argument. Tests of the null-basis transformations checked four independent parameter settings, in addition to the exact support and projector calculations above. No mass gap, novelty claim or construction conclusion.
