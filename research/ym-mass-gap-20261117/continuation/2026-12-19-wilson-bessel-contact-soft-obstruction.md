# Wilson kinetic log-convexity and the full contact term do not force a soft gain
December 19 UTC · Track A C/D1 · falsification in a two-dimensional transfer pencil, not in the spatial Wilson gauge theory

The actual SU(2) temporal coefficients, spectral commutation of all kinetic derivatives, the full positive contact-square calculation, and uniformly bounded **two** pointwise curvatures along a cold sequence are jointly insufficient for an inverse-fifth bound. The countermodel has exact spatial/temporal source interference and uses the original integer period. Its nonphysical spatial operator is the specific hypothesis an interacting proof must improve.

## 1. Kinetic data fixed; low-energy angle adjustable

Take \(\kappa_m(x)=2I_m(ze^x)/(ze^x)\), \(m=1,2\), at a single sufficiently small, fixed \(z>0\). Let \(K(x)=\operatorname{diag}(\kappa_1(x),\kappa_2(x))\), \(K_0=K(0)\), and \(\gamma_m=\kappa_m'(0)/\kappa_m(0)\). These are genuine single-link Wilson eigenvalues, used here only as two matrix entries. The [positive Bessel power series](https://dlmf.nist.gov/10.25.E2) gives \(K''\ge K'K^{-1}K'\) and
\[
 d=\log(\kappa_2(0)/\kappa_1(0))+\gamma_2-\gamma_1
    =\log(z/4)+1+O(z^2)\ne0.
\]
Here \(0<\kappa_2(0)<\kappa_1(0)\). Clock and volume are fixed to one. For \(0<\epsilon\ll1\) choose \(0<\theta\ll1\), write \(O_\theta\) for the ordinary real rotation, and set
\[
 a=\kappa_2(0)/2,\quad
 L=a\operatorname{diag}(1,e^{-\epsilon}),\quad T_0=O_\theta L O_\theta^t,\quad
 M=K_0^{-1/2}(K_0^{1/2}T_0 K_0^{1/2})^{1/2}K_0^{-1/2}.
\]
Then \(M K_0 M=T_0\) exactly. It obeys \(M\le 2^{-1/2}I\): monotonicity of the positive square root gives \(M\le\sqrt a K_0^{-1/2}\). It also has a strictly positive lower bound independent of \(\theta,\epsilon\) for fixed \(z\) and \(\epsilon\le1\), by the same argument with \(T_0\ge ae^{-1}I\). With a single fixed sufficiently large \(k\), \(W=-(2/k)\log M\) therefore has \(0\le W\le6I\) throughout the family. Use the exact pencil \(T(x)=e^{-k(1-x)W/2}K(x)e^{-k(1-x)W/2}\).

At \(\epsilon=0\), \(T_0=aI\), \(M=\sqrt a K_0^{-1/2}\), and \(T'(0)/a\) is diagonal with entries \(\log(\kappa_m(0)/a)+\gamma_m\). Thus its off-diagonal coefficient after rotation is exactly \(d\sin\theta\cos\theta\). This is only the smooth matrix limit after a specified rotation; it is not a claim about a dissipative transition at exact degeneracy. For \(\epsilon>0\) let \(\widetilde D=O_\theta^tT'(0)O_\theta\) and \(A=-(\log M)=kW/2\). The full native coefficient, including its centering, is
\[
 J_{12}=\frac{L_{11}+L_{22}}{2L_{11}L_{22}}\widetilde D_{12}
        -(\cosh\epsilon-1)(O_\theta^t A O_\theta)_{12}.
\]
All factors are analytic in \((\epsilon,\theta)\) locally. At \(\theta=0\) the off-diagonal coefficient vanishes for every \(\epsilon\); its mixed derivatives are bounded on a compact small rectangle. Hence
\(J_{12}=d\sin\theta\cos\theta+O(\epsilon|\theta|)\).
The exact centering correction is \(O(\epsilon^2|\theta|)\), so it cannot cancel the leading coefficient. In particular this uses the original signed mark, not a substitution of one sector for it.

## 2. Both pointwise curvatures stay bounded

Take original integer period \(N=\lceil\epsilon^{-2}\rceil\). The dissipative Gibbs factor for the only positive transition is \(\tanh(N\epsilon/2)\to1\). For either direction (signed anisotropy, or the pure spatial derivative at fixed temporal coupling), the normalized pressure Hessian consists of:
- a contact trace bounded uniformly because \(a>0\) is fixed, the eigenvalues stay bounded away from zero and the matrix derivative jets are bounded;
- bounded diagonal self-terms and the exact static variance \(N w_1w_2(D_{11}/L_{11}-D_{22}/L_{22})^2=O(N e^{-N\epsilon})\);
- the actual positive distinct-step contribution \(O(|D_{12}|^2/(1-e^{-\epsilon}))=O(\theta^2/\epsilon)\). Here \(D\) denotes the derivative in that direction in the rotated basis and is \(O(|\theta|)\) off-diagonal since it is analytic and diagonal at \(\theta=0\).

For clarity, combining the first two bullets algebraically gives \(\sum_i w_i[D^{(2)}_{ii}/L_{ii}-(D_{ii}/L_{ii})^2]+N\operatorname{Var}_w(D_{ii}/L_{ii})\), where \(D^{(2)}\) is the true second derivative, no static block removed from the pressure. Contact-square terms have not been set to zero or discarded from either measured Hessian. Both curvatures are uniformly bounded for \(\theta=\epsilon\), including without any coupling average. The inverse first of the original source is \(O(\epsilon)\); its inverse fifth grows as \(d^2\epsilon^{-3}(1+o(1))\). More selectively, choosing \(\epsilon_j=2^{-j}\) and \(\theta_j=\epsilon_j^{5/2}/\sqrt j\) tests an inverse-fifth shell contribution of order \(1/j\) with both curvatures bounded in each such model. This latter statement concerns separate two-level models, not a single realized Wilson spectral measure or a direct-sum Gibbs argument.

## 3. Decision

This control is stronger than testing a freely assigned source or generic positive kinetic pencil: exact Wilson Bessel derivatives commute with the kinetic operator, both original log-trace curvatures are paid, and the source is the anisotropy derivative with the actual placement correction. What it lacks is the **spatial** Wilson plaquette multiplication and real gauge-local geometry constraining the relative eigenbasis. It does not rule out a bound exploiting those ingredients, nor imply a gapless gauge theory. Maxwell and the logarithmically soft comparator remain separate controls on the complete physical problem. Combined with the earlier [pressure-matched obstruction](2026-12-19-wilson-isospectral-source-obstruction.md), this warrants leaving pressure/contact-only arguments and testing spatially connected transport of the marked neutral sector. D1 stays open.

[Numerical fixture](verify-wilson-bessel-contact-soft-obstruction-2026-12-19.mjs): 14,499 floating-point assertions using direct Bessel jets, a separate 2×2 positive square-root formula, two pressure curvatures and the full native mark. The fixture tests the scaling and normalization; the analytical argument supplies the limit and uniform bounds.
