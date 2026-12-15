# Three actual compact Gauss loops pay the singular angular gradient

Track A C/D1 · December 15, 2026 UTC · Base 8c571fa345d3ed1815d3b3e85d336f2d294566cc. Same cubic SU(2) tori \(4\mid L,\ L\ge8\); same actual ordered compact hot Gibbs law, original thermal period, then fixed spatial regulators as in the [clock construction](2026-12-14-wilson-hot-gauss-dynamics.md). No replacement of the position or momentum law.

**Result.** A volume-uniform, position-averaged inverse radius moment of every exponent \(s<3\) follows from three original elementary loops and the actual radial-conditioned compact Haar comparison. This removes the cutoff and the old \(\ell^1\) loss in the **full** signed angularly retained stress derivative:
\[
 \|Q_A D_S(f)\|_{L^2(\pi_z)}\le C|z|^3\|\nabla_{\rm lat} f\|_2
\]
for sufficiently small fixed \(|z|\) in the stated hot regulator. It gives \(O(|z|^3a)\) for a normalized smooth spatial packet on fixed physical volume, improving \(O(|z|^3a^{1/4})\) in the same units. Under the **actual interacting** generator it pays the strict-band contribution of this retained derivative uniformly away from zero, with its explicit inverse frequency cost. Neither the even magnetic torque nor the full physical infrared response is paid.

## 1. Three projected loop axes

Fix a stored link \(l\). Choose any three distinct elementary faces through \(l\), for example the two in one coordinate plane on opposite sides and a third in the other plane. They share no edges outside \(l\), and their three opposite parallel edges have six distinct endpoints. For each choose a unit adjoint holonomy axis \(n_i\) in the tail frame at \(l\), parallel transport around the loop, and put the corresponding signed flux divided by two on its oriented links. Reversed traversals are stored at the original tail by transport with a minus sign. Root closure uses precisely that holonomy stabilization. The three resulting horizontal vectors \(q_i\) have norm one; division by two gives \(q_i(l)=n_i/2\). Let \(G_{ij}=\langle q_i,q_j\rangle\), \(N=(n_1,n_2,n_3)\). In fact \(G_{ij}=n_i\cdot n_j/4\) off diagonal, so \(G\) is invertible uniformly, and \(\|G\|\le3\) suffices. Orthogonal projection onto this horizontal span yields the pointwise quadratic-form lower
\[
 C_l(U)=(\mathsf P_U)_{ll}/2 \succeq NG^{-1}N^t/8\succeq NN^t/24,
 \qquad \det C_l(U)\ge 24^{-3}|\det N|^2 .
\]
This does not assert a worst-case angular lower or independence of actual link variables.

Under the true joint auxiliary law of the [two-loop comparison](2026-12-14-wilson-hot-two-cycle-resonance.md), condition on \(v\) and every link other than these three opposite links. At zero magnetic tilt the latter have independent normalized axial tilts, each bounded by \(1+r_x r_y\le(1+r_x)(1+r_y)\) relative to Haar. At nonzero \(z\) only faces touching at least one of those links affect their joint conditional law; there are at most twelve such faces and each trace has width two, so normalization costs at most \(e^{24z_*}\) for \(|z|\le z_*\). Holding the other links fixed, the three free Haar variables produce independent Haar rooted holonomies by translations or inversion. For Haar SU(2), each unoriented nondegenerate axis is uniform by conjugation invariance. Degenerate rotations are null. Consequently for \(0\le b<1\) the reference moment of \(|\det N|^{-b}\) is finite: conditional on the first two axes,
\(|\det N|=|\sin\theta_{12}||T|\), with \(|T|\) uniform on \([0,1]\) (rotation invariance of the third axis). The first factor has mean inverse \(b\)-power \(\tfrac12\int_{-1}^1(1-t^2)^{-b/2}dt\), finite for \(b<2\), and the second costs \(1/(1-b)\). The six endpoint factors are paid by the actual [joint radial moments](2026-12-14-wilson-radial-chessboard.md), or Hölder with the uniform sixth moments of the fixed six radial variables. Integrate the true marginal. This proves \(\sup_l E_{\pi_z}|\det N|^{-b}<\infty\) uniformly in volume and small fixed \(z\); the geometry perturbation is annealed, not discarded as exceptional.

## 2. A weighted inverse length, without a logarithmic debit

Given \(U\) off the null degenerate set, diagonalize the local Gaussian covariance at \(l\): write its eigenvalues as \(\lambda_i>0\) and set \(p_l=C_l^{1/2}Z\), with standard \(Z\in\mathbb R^3\) in that eigenframe. For any other edge \(e\) (also allowed \(e=l\)), the conditional Gaussian regression \(p_e\mid U,Z\) has covariance bounded by \(I/2\); its linear mean map in \(Z\) has squared operator norm at most \(1/2\) by the Gaussian variance identity. Thus \(E[1+|p_e|^m\mid U,Z]\le C_m(1+|Z|^m)\) for \(m\ge0\). The arithmetic-geometric mean inequality gives
\[
 (\sum_i\lambda_i Z_i^2)^{-s/2}
 \le 3^{-s/2}(\det C_l)^{-s/6}\prod_i |Z_i|^{-s/3}.
\]
The standard product Gaussian integral weighted by \(1+|Z|^m\) is finite when \(0\le s<3\), by the separate integrable singularities at exponent \(s/3<1\). The remaining position factor is at most \(C_s|\det N|^{-s/3}\), paid above at that same strict range. We obtain the useful genuine weighted estimate
\[
 \sup_{e,l}E_{\pi_z}[(1+|p_e|^m)|p_l|^{-s}]\le C_{m,s,z_*},
 \qquad 0\le s<3.
\]
The constants are not asserted bounded at \(s=3\); even an ordinary full-rank three-dimensional local Gaussian diverges at that endpoint. No inverse joint Gaussian block determinant was assumed.

## 3. Pay the full rooted current and use the actual spectral projector

Reuse the [exact exponentially local rooted expansion](2026-12-15-wilson-hot-retained-gaussian-gradient.md) of the full \(Q_A D_S=\sum_{ep} w_{ep}\sum_R Y_{ep,R}\), \(w_{ep}=b_p-a_e\). At each radius \(R\), the previous analyticity proof bounds the normalized mark and single-axis derivatives by \(C|z|^3e^{-cR}\), with at most \(C(1+R)^3\) links in each support and that many anchors per link. The current \(Y_{ep,R}\) is odd under reversal of **all** momenta conditional on \(U\); thus its conditional mean is identically zero. Ordinary momentum derivatives are bounded in magnitude by \(C|z|^3e^{-cR}(1+|p_e|/|p_l|)\) per supported link, including the derivative of the front length if applicable. Section 2 with \(m=s=2\) pays these directly in actual \(L^2\). For rigor first apply conditional Gaussian Poincaré to the smooth cutoffs of the previous proof. As cutoff length tends to zero the derivatives of the cutoff itself vanish in \(L^2(\pi_z)\), since on the transition annulus they are dominated by \(C|p_e|/|p_l|\) and the annulus measure tends to zero with an integrable square majorant. The marks converge in \(L^2\) separately, and the conditional means remain zero. The [Gaussian Poincaré inequality](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n2-p03.pdf#page=22) followed by Cauchy at each differentiated link and integration in \(U\) bounds the radius-\(R\) sum by \(C(1+R)^3|z|^3e^{-cR}\|w\|_2\). Summing \(R\) proves the displayed all-orders bound. No assumption on covariance of the retained **even** means entered.

Let \(I\subset\{\ell_0\le |u|\le\ell_1\}\), \(\ell_0>0\), for the spectral projector \(E_I\) of the genuine skew generator \(L_z\) in its standard self-adjoint frequency convention. From \(L_z S_f=z D_S(f)\) the exact decomposition on \(I\) of the original signed source has retained contribution \(z (L_z^{-1} E_I)Q_AD_S\) and the analogous angular fluctuation contribution. The first has norm at most \(C|z|^4\|\nabla f\|_2/\ell_0\), because \(L_z^{-1}E_I\) is a bounded spectral multiplier. Neither \(Q_A\) nor its complement is commuted with \(L_z\). This estimate concerns how much of the exact source identity is carried by that term; it does not prove that the other term has small low-frequency weight. In particular it cannot be summed to \(u=0\) at fixed physical normalization. Choosing a small \(u\) depending on \(a\) requires keeping the displayed \(\ell_0^{-1}\) and the original conversion \(B\omega=h u\).

**Controls and pivot.** The bound solves a singular angular-gradient cost despite rare axis alignments and coherent positions. It is not a phase-mixing or dynamical elimination of the even resolvent torque, whose small frequencies, carrier normalization and surviving exterior position means are distinct obligations. Maxwell and logarithmically soft gapless spectra are compatible, as are hidden neutral states and thermally near-degenerate transitions in gapped systems. There is no Wilson-loop relative-error, continuum-scale or inverse-\(5/2\) conclusion. The next worthwhile step is a noncircular comparison for that even magnetic torque or its exact cancellation in the original source, not more odd-current norm improvements.

[Reproducible fixture](verify-wilson-hot-three-cycle-angular-gradient-2026-12-15.mjs): 1,536 oriented link stars and six-endpoint checks, 256 axis Gram determinants, and the integrable third-axis moment computed by substitution. These support the structural inputs and do not substitute for the analytic proof or external review.
