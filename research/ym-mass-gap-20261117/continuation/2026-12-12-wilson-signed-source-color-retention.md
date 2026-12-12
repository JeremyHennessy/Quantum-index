# The original signed Wilson clock retains its weight under two kinetic-color masks

December 12, 2026 UTC · Track A C/D1 · exact base eaa4a6a6ce8963f891cf205a24c553bdf274be24 · research only.

**Result.** For the actual periodic compact SU(2) Wilson law, blank time already present on either side of the complete signed source converts an unweighted color-tail probability into a bound on the part of the physically normalized source outside the selected two-sided color corner. The method pays one genuine **signed four-copy budget in the original period**. It does not pay the potentially unbounded ratio of an absolute-source partition to a signed one. It retains the true clock, all common thermal energies, and both source orientations. In particular the change of a bounded-gain real-time quadratic test is **quadratic** in the omitted packet norm, uniformly in its real-time lags. This is source retention under masks, not a replacement Hamiltonian or an absolute upper bound on the retained signal.

## 1. True same-period midpoint and signed source

Fix a finite nonaliasing spatial page in the actual isotropic Wilson law, coupling \(\beta\ge1\), temporal spacing \(a>0\), and integer \(N\) divisible by four. Write \(T=MKM\) on the physical Gauss space, \(A=K^{1/2}M^2K^{1/2}\), and \(Z=\operatorname{Tr}A^N\). A common vacuum scaling may be used; it cancels below. Use the positive support throughout. The [usual Wilson transfer](https://bib-pubdb1.desy.de/record/396349) admits the exact polar unitary \(U\) of \(K^{1/2}M\): the operator and its adjoint are injective with dense range on this finite-page Hilbert space. Indeed the normalized Wilson convolution has strictly positive Peter–Weyl eigenvalues and \(M\) is bounded and boundedly invertible at a finite regulator. Thus \(A=UTU^*\). No inverse of \(T\) is applied to a source, and no positive position-space kernel for a kinetic half-step is assumed.

Use the [actual open, signed Wilson marked core](2026-12-11-native-temporal-gauge-marked-core.md) \(D_{\rm site}\), including all electric and magnetic terms, transported stencils, coefficients and the original physical prefactor, for an integer body duration \(d\). Carry it to the midpoint by \(D=UD_{\rm site}U^*\). This is unitary equivalence of the genuine signed core, not a new identification of a site position observable with a one-half kinetic kernel. Full Gauss projection occurs at the actual body boundaries, not in its interior. The physical Hamiltonian is \(H=-a^{-1}\log A\) (up to the common vacuum constant).

For integer \(s,r>0\) with \(s+d+r=N/2\), the normalized packet is \(Y=Z^{-1/2}A^s D A^r\). Choose integer \(u,v\ge0\), \(u+v+d=N/4\), \(u<s,\ v<r\). Choose the actual source support and positive clearances so that the reflected four-copy test is valid. In particular arbitrary wide marks with \(d\ge N/4\) are **not** automatically covered. Set
\[
 x=s-u>0,\quad y=r-v>0,\quad x+y=N/4,\quad
 W=A^u D A^v,\qquad B_4=Z^{-1/4}\|W\|_4 .
\]
Its fourth power is the true \(\operatorname{Tr}[(W^*W)^2]/Z\), evaluated at \(4(u+d+v)=N\) original time steps with all signs intact. It equals the site-source four-copy measurement by unitary equivalence; nonnegative moment powers here mean powers of \(W^*W\), not pointwise positivity of a signed source. On independently qualified pages one may use the [separated signed budget](2026-12-03-native-higher-schatten-arcs.md). At each finite regulator \(B_4\le\|F\|_\infty\) if the *actual full signed cylinder*, with its physical normalization, has that verified sup bound: the exact site kernel modulus is bounded by \(\|F\|_\infty T^d\); bound the four cyclic kernel factors and close the original period. This fallback does not prove bounded physical stress in the continuum. No division by \(\|Y\|_2\) occurs, even when \(Y\) vanishes.

## 2. Pay both endpoints using only original unweighted seam tails

For gauge-invariant discarded projections \(Q_L,Q_R\) on the physical midpoint let \(P_i=I-Q_i\) and \(\pi_i=Z^{-1}\operatorname{Tr}Q_i A^N\). They need not commute with \(A\), one another, or the clock. At the left an application of [Araki's trace inequality](https://doi.org/10.1007/BF01045887) with exponent \(p/2\), \(p=N/x\ge4\), gives
\[
 \|Q_L A^x\|_p^p
 =\operatorname{Tr}[(A^x Q_L A^x)^{p/2}]
 \le\operatorname{Tr}(Q_L A^N).
\]
The right uses \(q=N/y\ge4\) and adjoints. The inequality holds for noninteger \(p,q\); it concerns fractions assigned to trace ideals, not a changed \(N\) or fractional Wilson path step. Finite spectral sections, positive-contraction approximation of \(Q_i\), and trace-ideal convergence justify the formula on the full support; since \(0\le Q_i\le1\), the power of a compressed projection before taking the limit is bounded by the compression itself.

Let \(V_L,V_R\) be any unitaries commuting with \(A\) (e.g. the actual energy phases and, if needed, translations). They need not commute with \(Q_i\). With \(X=V_LYV_R\), apply Hölder to \((Q_L V_L A^x)\,W\,(A^y V_R Q_R)\) and use \(1/p+1/4+1/q=1/2\). Write \(l=\pi_L^{x/N},\,r_0=\pi_R^{y/N}\). In the following inequalities absence of an endpoint projection means using the full blank instead:
\[
 \|X\|_2\le B_4,\quad
 \|Q_L X\|_2\le B_4 l,\quad
 \|X Q_R\|_2\le B_4 r_0,\quad
 \|Q_L X Q_R\|_2\le B_4 l r_0 .
 \tag{1}
\]
The phase dependence cancels in the endpoint Schatten norms *before* bounding the source. Common hot pairs are included. A direct signed pointwise hardening comparison would in general fail: for the positive two-state kernel with unit diagonal and off-diagonal \(b\in(0,1)\), the reflected signed trace with \(\operatorname{diag}(1,-1)\) is \(2-2b^2\) and increases when the off-diagonal is decreased.

For \(Q_i\) the complement of a simultaneous ordinary-link cap on a list of midpoint links, use the [actual unweighted one-face Wilson tail](manuscript-partial-color/PAPER-I-REFLECTED-WILSON-HIGH-CUTOFF-2026-12-12.md#2-the-one-hardening-comparison-paying-the-unchanged-marked-denominator) with the **original** period:
\[
 \pi_i\le \min\left(1,C_0\sum_{e\in i}e^{-c_0 J_e\log(1+J_e/\beta)}\right).
 \tag{2}
\]
The ordinary projections commute, so the union bound holds in operator order. If instead \(P_i\) is the **orthogonal projection onto the intersection** of retained proper-subset color subspaces, use an ordinary-link cap below each cutoff by the SU(2) highest-weight triangle inequality. The range of that ordinary cap is inside every retained range. The projection order gives (2) to the intersection even if the subset projectors do not commute. No claim about multiplying noncommuting projectors or the rank of this intersection is used.

## 3. Quadratic cost for the actual spectral tests, not a new transfer

On Hilbert–Schmidt space let \(\mathcal P(X)=P_L X P_R\), an orthogonal projection. With \(\Delta=B_4\sqrt{l^2+r_0^2}\), (1) implies \(\|(1-\mathcal P)X\|_2\le\Delta\) by the two orthogonal terms \(Q_LX+P_LXQ_R\). This bound holds also at zero lag and every reverse lag. The operator \(\mathcal U X=V_L X V_R\) is unitary on Hilbert–Schmidt space. Set \(R=(1-\mathcal P)Y\). Expanding the difference of the two quadratic clocks and moving the omitted vector to the orthogonal corner in each mixed term gives
\[
 \begin{split}
 &|\langle Y,\mathcal UY\rangle-\langle\mathcal P Y,\mathcal U\mathcal P Y\rangle|\\
 &\le
 \|R\|_2\Big(\|(1-\mathcal P)\mathcal U Y\|_2+
              \|(1-\mathcal P)\mathcal U^*Y\|_2+\|R\|_2\Big)
 \le 3\Delta^2 .
 \end{split}
 \tag{3}
\]
For an after-clock projection the exact norm-square loss is at most \(\Delta^2\) by orthogonality. Both statements concern the original \(H\); they do not bound the error of replacing \(H\) by a hard-compressed operator. They also do not assign physical excitation energies to link labels.

Take \(V_L=e^{itH},V_R=e^{-itH}\) for a Bohr readout. Integrate (3) against any finite complex filter measure on true lags, giving absolute error at most \(3\Delta^2\|\nu\|_{\rm TV}\). An independent left/right energy test works as well. For a fixed smooth compact band shape shifted or rescaled on the Bohr axis, the Fourier total variation is invariant under that affine change, so the **absolute** error budget need not grow as the band narrows. Likewise use the [bounded-gain original clock](2026-12-11-native-one-sided-clock-gain.md) in its qualified setting. Sharp discontinuous windows or a singular inverse moment do not automatically have such a representation. The normalized source, all positive physical energy differences, all thermal weights and the zero-Bohr convention remain those of the actual original readout. A center phase or true momentum unitary can be kept in the test; if multiple packet bounds must be summed, pay that sum separately.

At logarithmic \(\beta\le b_0\log(1/a)\) and fixed positive lower fractions \(x/N,y/N\), a polynomial number of capped links and a polynomial finite-regulator bound on \(B_4\) suffice to make \(\Delta^2=O(a^m)\) for any prescribed finite \(m\), by choosing \(J\ge K_m\log(1/a)\): the exponent in (2) is at least \(c_0 K_m\log(1+K_m/b_0)\log(1/a)\). There is no increasing-volume uniform assertion without the stated counting/budget hypotheses. A single vanishing guard, or physical normalization amplified on a faster scale, needs a separate estimate. There is no lower bound on the original band weight and hence no relative-error conclusion for an arbitrarily tiny band at a fixed mesh.

## 4. Falsification and decisive limit

* **Neutral and logarithmically soft:** make every low physical line lie inside the retained corner. Then the discarded error can vanish identically while the signal has mass \(2^{-5j/2}/j\) at \(s=2^{-j}\). Its desired inverse moment diverges as \(\sum 1/j\), though a strictly weaker moment is finite. A hidden neutral state can likewise remain. No amount of cutoff accuracy pays the retained weight. Smooth or gapped examples alone would not test this.
* **Extensive gapped control:** append independently gapped tensor spectators to \(A\), putting their blank \(A_{\rm spect}^d\) in \(D\) and identity in the tested masks. Their full partition factors cancel out of \(B_4,\pi_i\) although the full vacuum-normalized heat trace grows exponentially in spectator number. No full-volume heat trace bound or finite-period vacuum approximation has entered.
* **Rare, coherent and sign controls:** the original signed \(B_4\) is an explicit assumption wherever its continuum size is not verified. Small \(\pi_i\) by itself does not control a source selected on rare excluded states. Coherent curvature, the retained conditional exterior and signed cancellations all remain in \(D\), rather than being replaced by its absolute path value. The retention implication is consistency, not a Maxwell-versus-interacting discriminator.

This strengthens the positive-source one-face result in a physically timed **signed observation**, and differs from the earlier [quadratic hard-transfer comparison](2026-12-04-wilson-quadratic-signed-source-leakage.md): there is no comparison transfer, inverse approximate clock or absolute-energy band restriction in (1)–(3). It also does not supply that different theorem's transfer replacement. Fourier tests may be taken before the prescribed fixed-physical-scale, mesh-first limit at any fixed resolution under the displayed bounds; no exchange of a singular dyadic sum with refinement is made. The unpaid estimate is the **retained** neutral signed absolute shell, including exterior-mean covariance and surviving hot near-degeneracies. Neither the inverse-5/2 moment, annular null exclusion nor any common physical spectral gap is established.

[Independent executable checks](verify-wilson-signed-source-color-retention.mjs): 450 noncommuting matrix geometries, 900 trace-ideal bounds, 3,600 one-endpoint and 1,800 two-discarded bounds, 1,800 real-time comparisons and exact orthogonal norm splits, the signed two-state countercontrol, explicit tensor spectator cancellations, and the first 400 gapless spectral shells. These are independent internal checks of the estimate and limitations, not an external referee or Wilson simulation.
