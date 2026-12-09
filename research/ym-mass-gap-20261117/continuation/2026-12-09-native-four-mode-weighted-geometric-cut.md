# Logarithmically many genuine Wilson marks pay the complete four-mode deletion error

December 9 UTC · Track A D1/C. The original-period [four-mode inverse-seven test](2026-12-04-native-four-frequency-inverse-seven-certificate.md) amplifies frequencies on the order of the inverse period by a factor of order \(L^7\). The [actual two-sided geometric cut](2026-12-09-native-bohr-both-endpoints.md) controlled unweighted hard windows; that did not itself control this positive weighted test for a noncommuting cut. Here we bound the weight as a Schatten multiplier uniformly **after** its unavoidable physical \(L^{7/2}\) normalization. The two cut errors are then summably small on dyadic periods with logarithmically many actually eligible Wilson marks. This does not bound the kept neutral signal.

## 1. The exact kernel is an inexpensive normalized Schur multiplier

Use precisely the four original Matsubara nodes \(\ell=1,2,3,4\), physical packet duration \(b=ha\), period \(L=Na=Mb\), and \(M\ge9\). For \(r=e^{-b\omega}\in(0,1)\) let \(q_\ell=2(1-\cos(2\pi\ell/M))\), \(D(r)=\prod_{\ell=1}^4[(1-r)^2+rq_\ell]\), and \(p(r)=r^2(1-r^2)\). The exact nonnegative one-orientation weight is
\[
 K(\omega)=b^7(1-r^M)p(r)/(2D(r)) .
\]
Extend \(F(\omega)=\sqrt{K(\omega)}/L^{7/2}\) by zero on the nonpositive real half-line. Equal energies, including all degeneracies, have exactly zero weight. There are absolute constants \(C_0,C_1\) with
\[
  \|F\|_\infty\le C_0,\qquad \operatorname{Var}_{\mathbb R}F\le C_1
\]
uniformly in \(M\) and \(b\). For the supremum, put \(x=b\omega\). When \(0<x\le1\), each denominator factor is \(r(4\sinh^2(x/2)+q_\ell)\ge e^{-1}(x^2+16/M^2)\); use \(q_1=4\sin^2(\pi/M)\ge16/M^2\), and \(\ell\le4<M/2\). The numerator after its factor of two is bounded by \(x\). Thus \(K\le e^4 b^7 x/(x^2+16/M^2)^4\le C L^7\). For \(x\ge1\) each denominator factor is at least \((1-e^{-1})^2\), giving \(K\le Cb^7\).

For the variation, the numerator of the \(r\)-derivative, ignoring positive constants and \(D(r)^2\), is
\[
 G(r) - r^M G(r) - M r^{M-1} p(r)D(r),\qquad G=p'D-pD' .
\]
Its first term has degree at most eleven and the other two together have powers in \(M-1,\ldots,M+11\). Their total supports therefore have at most 25 positions even at large \(M\). This nonzero polynomial has at most 24 positive roots by Descartes' rule of signs (the kernel is positive inside and zero at both ends). Thus there are at most 25 monotone pieces, also after positive square root and the strictly monotone change of variable to \(\omega\). So \(C_1=25C_0\) suffices. This argument does not approximate the spectral kernel by a Gaussian or discard its small positive frequencies.

For a reference energy eigenbasis, write \(\mathcal M_F(X)_{ij}=F(E_j-E_i)X_{ij}\). Its Schatten 2 norm is at most \(C_0\), and its Schatten 4 multiplier norm is at most \(\sqrt2 C_1\). In fact \(F(\omega)=\int 1_{\omega>t}\,dF(t)\) as a Lebesgue–Stieltjes integral (the continuous \(F\) gives no boundary atoms). The [shifted triangular comparison](2026-12-09-native-hard-bohr-lower-cut.md#2-dimension-free-band-selection-and-excluded-lower-endpoint) gives the bound \(\sqrt2\) on each such threshold: its nested column supports let one replace the upper half of \(Y^*Y\) by the corresponding entries of \(Y^*X\), and Schatten Hölder gives \(\|Y\|_4^2\le\sqrt2\,\|Y\|_4\|X\|_4\). This is a basic [Kwapień–Pełczyński triangle projection](https://doi.org/10.4064/sm-34-1-43-67) device with a direct elementary constant, not an assertion of new Schur multiplier theory. Take the integral first on finite spectral corners; dimension-free extension follows by ideal approximation. No commutation with a deleted physical projection occurs.

## 2. Apply the multiplier before the two actual geometric cuts

Write \(\mathcal A=T/\|T\|\) for the positive physical site transfer, \(Z=\operatorname{Tr}\mathcal A^N\), and \(P=\mathcal A^g M_{\rm src}\mathcal A^g=P^*\) for the unaltered complete native signed packet with its genuine endpoint guards, with integer \(g\ge1\). Define the HS matrix
\[
 S_F=Z^{-1/2}\mathcal M_F(\mathcal A^{N/2-h}P).
\]
By the exact eigenbasis matrix coefficients, \(L^7\|S_F\|_2^2=\int K\,dW\) with each positive Bohr pair counted once. The self-adjoint doubled four-mode convention uses \(2\int K\,dW\) and the same factor two on all costs. There is no shortened partition and no relation between auxiliary electric label and physical energy assumed.

Use orthogonal cut projections \(Q_-,Q_+\) on the two amplitude sides, with the actual Wilson half-step charge \(r_\nu=Z^{-1/(2N)}\|Q_\nu\mathcal A^{1/2}\|_{2N}\), polar-transported from their native choice where needed. The normalizations are exact on positive physical support. Put \(\theta=2/N\). The factorizations and genuine source costs \(C_{2,\nu},C_{4,\nu}\) are those of the [two-endpoint theorem](2026-12-09-native-bohr-both-endpoints.md): the left factor extracts a half-step from the original heat, and the right extracts one from the packet's existing terminal guard. \(\mathcal M_F\) commutes with these heat powers, not with either \(Q_\nu\). On the vertical edges of the earlier interpolation strip the two mask constants now are \(C_0\) and \(\sqrt2 C_1\). Hence with \(C=\max(C_0,\sqrt2 C_1)\),
\[
 0\le L^7(\|S_F\|_2^2-\|(1-Q_-)S_F(1-Q_+)\|_2^2)
 \le C^2L^7\sum_{\nu=\pm}r_\nu^2 C_{2,\nu}^{1-\theta} C_{4,\nu}^{\theta/2}.
\]
Indeed the two endpoint multiplications are commuting orthogonal projections on HS matrices, so their lost squared norm is bounded by the sum of their individual excluded squares. This is a bound on the full positive weighted sum, including its originally unresolved ultrasoft part, not applying an arbitrary frequency kernel after a noncommuting projection or identifying the result with the susceptibility of a new transfer.

The [one-step Wilson geometry](manuscript-partial-color/BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md) supplies \(r_\nu\le 2e^{-cm}\) for \(m\) well-separated eligible proper-color stars, at compatible isotropic pages and qualified thresholds. Use only that scope; overlapping action masks alone do not give the Haar pivot theorem. The [shifted-source comparison](2026-12-09-native-shifted-source-clock.md), under the already assessed all-separated-test premises, gives at each fixed admissible \(L\) the common two-source mesh limit \(C_2(L)\) and \(\limsup_a C_{4,\nu}^{1/N}\le1\). In the prescribed subsequent increasing-period sequence \(C_2(L)\) stays bounded. For any \(\eta>0\) choose
\[
 m(L)=\left\lceil \frac{7+\eta}{2c}\log(2+L)\right\rceil
\]
in the declared fixed physical units. At each fixed \(L\) such finitely many separated stars fit on sufficiently fine admissible spatial meshes of positive physical size. Thus the lost four-mode charge after the **mesh limsup first** is at most \(C' C_2(L)(2+L)^{-\eta}\), summable on dyadic periods. No uniform interchangeable \(a,L\) limit, statement about dense adjacent cuts, or source Gaussian approximation is used. This pays the quantitative rare-deletion part for this actual singular test, not the required upper estimate on its retained value.

## 3. The physical factor cannot simply be discarded

At any fixed \(s>0\), as \(M\to\infty\),
\[
 \frac{K(s/L)}{L^7}\ \longrightarrow\
 \frac{s(1-e^{-s})}{\prod_{\ell=1}^4(s^2+4\pi^2\ell^2)}>0 .
\]
This follows directly by multiplying each denominator factor by \(M^2\), and the numerator \(1-r^2\) by \(M\). A normalized source with a nonvanishing weight of a transition at \(s/L\) has four-mode charge of order \(L^7\). The actual retained sector is not proved free of such weight: the two-level soft control permits it algebraically, and the [interacting anisotropic Wilson rotor](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) independently supplies genuinely populated shrinking bands at fixed physical thermal period, though not the required native period/refinement limit. Massless Maxwell, logarithmically soft spectra, hidden low states and coherent neutral transmission are not excluded. It is precisely the complete kept source at physical separation, not the projection cost, that now needs the new interacting estimate. No inverse-5/2 moment, uniform continuum gap, manuscript change or scientific priority claim.

[Fixture](verify-native-four-mode-weighted-geometric-cut.py) checks exact derivative supports and nested-multiplier identities, period amplification and mark-budget behavior. Internal mathematical check only; separate referee and external review have not occurred.
