# All-spin Wilson coupling score bounded by the exact transfer logarithm
December 19 UTC · Track A C/D1 · original compact SU(2) Wilson transfer, all labels, all original periods

The [Maxwell orientation test](2026-12-19-maxwell-signed-exterior-rest-gram.md) separates energy cancellation from the scalar source. Here the interacting Wilson temporal source is placed in a form norm governed by the **full exact transfer** rather than a selected electric-spin tail: its symmetrically normalized single-step coefficient lies between zero and twice the absolute transfer logarithm. The exact complete two-step scalar and anisotropy marks then satisfy a row-wise forward bound with all common energies included. The form does **not** survive subtracting the vacuum energy in this argument; no infrared gain is claimed.

## 1. Exact one-link differential inequality, with no cutoff in spin

Write \(z>0\) for the temporal coupling, \(m=2j+1\), \(k_m(z)=I_m(z)/I_1(z)\), and \(L_m=-\log k_m\). This is the actual normalized SU(2) Wilson convolution coefficient (character integration as in the [native clock report](2026-12-19-wilson-boundary-clock-subtraction.md)). Let a dot be \(z\partial_z\), \(u_m=\dot{\log I_m}\), \(\Delta=u_m-u_1\), \(U=u_m+u_1\), \(d=m^2-1\). The [Bessel equation and power series, DLMF 10.25.1–2](https://dlmf.nist.gov/10.25) give
\[
 \dot\Delta=d-U\Delta,\qquad
 u_m=m+2\mathbb E K,\quad \dot u_m=4\operatorname{Var}K,\qquad
 {\mathbb P}(K=k)\propto{(z^2/4)^k\over k!(m+k)!}.
\]
The positive series converges locally uniformly with the required derivatives. The birth-weight ratio is decreasing: set \(b(k)=(z^2/4)/(m+k+1)\); then \(\mathbb E[Kf(K)]=\mathbb E[b(K)f(K+1)]\). Taking \(f=1,K\) gives \(\operatorname{Var}K=\mathbb E K+\operatorname{Cov}(K,b(K))\le\mathbb E K\), where the covariance has the sign seen by an independent two-copy difference. Hence \(0\le\dot u_m\le2(u_m-m)\).

For \(m>1\), \(d/U\) is a subsolution of the exact first-order equation (\(\dot U\ge0\)), while \(d/(U-2)\) is a supersolution because \(\dot U\le2(U-m-1)\le2(U-2)\). These comparisons hold on the entire logarithmic line. At \(z\downarrow0\) the upper comparison starts at \(m+1>m-1=\Delta(0)\). For the lower comparison the two boundary values agree; integrate the inhomogeneous difference with integrating factor, starting at \(\log z=-R\), and take \(R\to\infty\). The boundary term dies since \(U\ge m+1>0\); the forcing is nonnegative. Therefore
\[
 {d\over U}\le\Delta\le{d\over U-2},\qquad
 -2\Delta\le\dot\Delta\le0.
\]
Convolving the last lower derivative inequality along increasing \(z\) yields \(\Delta(y)\ge(z/y)^2\Delta(z)\) for \(y\ge z\). For each fixed \(m\), \(k_m(y)\to1\) from the normalized compact Wilson convolution concentrating at the identity; bounded normalized character and compactness prove this limit directly. Consequently \(L_m(z)=\int_z^\infty\Delta(y)\,dy/y\ge\Delta(z)/2\). On \(m=1\) all these scores vanish identically. The conclusions are uniform over the entire label set and all \(z>0\):
\[
 0\le S_m:=\dot{\log k_m}\le2L_m,\qquad -2S_m\le\dot S_m\le0.
\]
The normalized kinetic log curvature is nonpositive. This does not contradict the positive unnormalized Bessel log curvature used in the [contact completion](2026-12-19-wilson-full-native-anisotropy-curvature.md): a coupling-dependent scalar has been separated here, and scalar multiples of the transfer have no nonzero Bohr entries.

## 2. Transport to the full Wilson transfer without comparing labels to energies

On a finite spatial regulator in physical Gauss space write \(K=\otimes_\ell K_\ell(z)\) restricted to that space, \(W\ge0\) for the spatial Wilson deficit sum, \(M=e^{-k W/2}\), \(T=MKM\), \(D=-\log T\). Use precisely the above \(K_\ell\) normalized to eigenvalue 1 in the trivial representation; \(0<T\le I\). Products and gauge restriction preserve \(0\le S=K^{-1/2}\dot K K^{-1/2}\le2Q\) with \(Q=-\log K\); the operators commute before magnetic multiplication but not with it. The polar decomposition \(K^{1/2}M=U_0 T^{1/2}\) has unitary \(U_0\) because \(M\) is boundedly invertible at this finite regulator and \(K\) is positive injective with dense range. In particular \(U_0TU_0^*=K^{1/2}M^2K^{1/2}\le K\). Monotonicity of the logarithm proves \(U_0^* Q U_0\le D\), not an identification of the two operators. The logarithm inequality for possibly singular spectral accumulation follows by adding \(\varepsilon I\), the resolvent integral for the logarithm, and monotone convergence of shifted nonnegative forms on the form domain of the larger operator. As a result for \(R=M\dot K M\),
\[
 \boxed{0\le {\cal S}:=T^{-1/2}RT^{-1/2}=U_0^* S U_0\le 2D.}
\]
The equality first holds on the natural finite-energy vectors in the form sense, then on the domain of the controlling form. Also \(T\le M^2\) by \(K\le I\); thus \(0\le kW\le D\). These inequalities keep the exact magnetic factor and require no continuum approximation, high-spin exclusion, or division by a tiny partition ratio. They compare to the **absolute** transfer logarithm, not an arbitrary auxiliary electric energy.

For example as forms the normalized single-step temporal contact derivative after the square subtraction obeys
\[
 -2{\cal S}\le
 T^{-1/2}M(\ddot K-\dot K K^{-1}\dot K)M T^{-1/2}
 \le0 .
\]
This uses the normalized kinetic scalar convention and the displayed \(\dot S\); there is no claim of negative curvature for the unnormalized total pressure.

## 3. Original-period source-weighted forward bound and its precise limit

The positive-frequency entries of the site-centered two-step source with either relative Euclidean sign come from \(T(kW)T\) and \(\{T,R\}/2\), as in the actual Wilson boundary identity. The raw action temporal deficit has the **opposite** sign to \(\dot K\), modulo a stationary scalar; allowing either sign covers the energy and the same-sign Euclidean scalar without identifying either with a renormalized continuum trace. In units \(x_a=-\log\lambda_a\), its full two-step entry divided by \(\sqrt V \lambda_a\lambda_b\) is
\[
 F_{ab}^{\pm}=V^{-1/2}\big[(kW)_{ab}\ \pm\cosh((x_b-x_a)/2){\cal S}_{ab}\big].
\]
For every \(\eta>0\), each row on \(0<x_b-x_a\le\eta\) obeys
\[
 \sum_b |F_{ab}^{\pm}|^2
 \le {1\over V}\,[1+2\cosh(\eta/2)]^2\,x_a(x_a+\eta).
\]
The sum here is over just that positive-difference band. Indeed a nonnegative \(A\le cD\) has the form \(D^{1/2}B D^{1/2}\) with \(0\le B\le cI\) on the nonzero form range, extending by zero on the kernel. Parseval on that band bounds its row by \(c\sqrt{x_a(x_a+\eta)}\). Apply this to both marks in the same row and take a single triangle bound, paying both signs and their full cross term. Arbitrary degeneracies are included; no choice of eigenvectors within degenerate subspaces is charged separately. In particular for any starting-energy set \(I\), the entire forward positive-frequency band with \(x_a\in I\) costs at most
\[
 { [1+2\cosh(\eta/2)]^2\over V }
 \sum_{x_a\in I}{ e^{-Nx_a}\over \operatorname{Tr}T^N}\,x_a(x_a+\eta) .
\]
The same bound works for the dissipative weight, since its additional factor \(1-e^{-N(x_b-x_a)}\in[0,1]\). The formula covers all common energies and explicitly uses the original integer period \(N\). Use \(\eta=h\,\omega_{\max}\) when matching a frequency in clock units \(h\); do not treat the absolute \(x_a\) as vacuum-relative by dropping a scalar on the right. At each fixed regulator the required trace moments converge by smoothing of the original transfer (or use \(x^2e^{-Nx}\le C_N e^{-Nx/2}\) and Schatten smoothing). No claim of physical-volume uniform heat moments follows.

**Exact obstruction to a vacuum-relative inference.** Even a positive form \(A\le2D\) with \(D=\operatorname{diag}(a,a+\delta)\), \(a,\delta>0\), can have \(A=a\begin{pmatrix}1&1\\1&1\end{pmatrix}\), since the principal minors of \(2D-A\) are positive and its determinant is \(2a\delta\). The off-diagonal entry stays \(a\) as the gap \(\delta\) collapses and survives subtracting any stationary function of \(D\). This is a test of the comparison, not a proposed Wilson spectrum. The bound may be useful to charge high common energies at an ordered regulator, but is not adequate for extensive vacuum offsets, logarithmically soft states, correlated neutral exterior means, effective physical clock matching or the first missing inverse-\(5/2\) moment. It does not exclude a gapped extensive theory just because its absolute energy or thermodynamic heat trace is large. The next meaningful strengthening needs an interacting source-weighted **vacuum-relative** estimate or connected spatial gain, not a smaller constant in the one-link inequality.

[Reproducible fixture](verify-wilson-coupling-score-transfer-log-2026-12-19.mjs) checks the positive series versus the independent Riccati equation, all stated scalar signs/bounds over a finite grid, and exact 2-by-2 principal minors. The form comparison itself is analytical, not a fit to the grid.
