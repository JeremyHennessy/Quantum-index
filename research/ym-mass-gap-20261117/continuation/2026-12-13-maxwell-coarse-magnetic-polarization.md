# Scalar spatial-flow regression misses the leading signed near-null source

December 13, 2026 UTC · Track A C/D1 · base 28abc9ae2d1885458f06805c10c3af264436252f · a quantitative negative control, not an estimate for interacting Wilson.

**Result.** The same-law [short-arc quotient](2026-12-13-wilson-short-arc-quotient-band.md) can preserve the true mixed weight of the Wilson scalar and fixed-output spatial magnetic marks. It does not guarantee that a scalar magnetic probe carries the same signal. In continuum transverse Maxwell, even an oracle allowed different scalar magnetic coefficients at each constituent momentum pair captures a vanishing fraction of the signed curvature-square weight just above the physical cone. At each fixed nonzero original finite period the sharp oracle fraction is asymptotic to \((\pi/4)/\log(1/d)\), where \(d=(\omega-|\mathbf K|)/2\); in the vacuum it is \(\pi d/|\mathbf K|\). Local magnetic tensor corrections with uniformly bounded regular coefficients also leave the leading finite-period signal. Two magnetic tensor structures recover it exactly in this free comparator only after a nonlocal inverse derivative on both legs. This falsifies a scalar flow replacement based on the existing mixed comparison alone.

## 1. Keep the signed source and both transverse polarizations

Use the literal Euclidean-slice curvature probe \(F=\frac12:(E_E^2+B_{\rm mag}^2):\), with \(E_E=[H,A]\). It is **not** the vanishing conformal Maxwell stress trace. Use the same canonical continuum oscillator measure and conventions as the [signed finite-period curvature calculation](2026-12-12-wilson-hessian-scalar-mesh-cone-floor.md). Statements concern bounded-energy spectral windows, not unsmeared time-zero norms. The period is denoted \(\mathcal B\); \(c_{\mathcal B}(x)=(1-e^{-\mathcal B x})^{-1}\). Write \(k,l>0\) for constituent momentum lengths and \(z=u\cdot v\) for the cosine of their directions. For creation take \(\mathbf K=ku+lv\), \(\omega=k+l\), \(s=\omega^2-|\mathbf K|^2=2kl(1-z)\). Use the common normal \(n\) followed by \(n\times u\) and \(n\times v\) in the polarization bases. In that order remove the common creation factor; the contracted magnetic bilinear and the **complete** signed bilinear are
\[
 M=-\operatorname{diag}(z,1),\qquad F_*=(1-z)\operatorname{diag}(1,-1).
\]
The sign of \(M\) is the product of two spatial imaginary derivatives. Replacing \(E_E\) by the Hermitian electric field without correcting this sign would test a different source.

Any translation-covariant spatial heat filter applied independently and rotationally to the magnetic field multiplies each magnetic leg by a scalar radial profile. Thus the Wick-quadratic part of an ordinary scalar energy measurement of that field is a scalar times \(M\), even for multiple flow times or cross products of two flow times with the Euclidean dot contraction. Multipliers depending on the observable's total energy and momentum, and arbitrary common spatial smearing of a prescribed output, do not change this fiber property. More generally allow **any** scalar coefficient depending on the ordered constituent momenta and on the external spectral parameters. This strictly enlarges the tested regression space; a lower bound on the oracle error applies also to every such scalar flow fit. We do not assume that a finite set of scalar measurements realizes the oracle optimum.

In the two-polarization Frobenius product the pointwise explainable fraction is
\[
 r(z)=\frac{|\langle M,F_*\rangle|^2}{\|M\|^2\|F_*\|^2}
       =\frac{(1-z)^2}{2(1+z^2)} .
\tag{1}
\]
At \(z=1\) the signed weight is zero and the formula is read by continuity. The optimally fitted residual has squared weight \(1-r(z)\) times the original. On a hard-sharing subinterval where \(k,l\) are bounded below and \(|\mathbf K|\) is on a compact nonzero annulus, the removed fraction is \(O(s^2)\), not an order-one approximation. By contrast, exactly at rest \(z=-1\) and the scalar matrices are proportional. A zero-spatial-momentum fit does not address this problem.

## 2. Pay the actual finite-period endpoint weights before taking the cone limit

Fix \(q=|\mathbf K|\in[q_0,q_1]\), \(q_0>0\), above the physical cone. No thermal one-to-one scattering contributes for \(\omega>q\): the free dispersion satisfies the exact triangle inequality, with no restriction on common energies. Pair annihilation has negative frequency. Thus the original finite-period positive pair weight is \(c_{\mathcal B}(k)c_{\mathcal B}(l)\), including thermal spectators after normalization. By the [previous exact coarea](2026-12-05-maxwell-polarized-local-matched-source-obstruction.md), let
\[
 d=(\omega-q)/2,\quad e=(\omega+q)/2,\quad s=4de,\quad
 l=d+e-k,\quad  k\in[d,e].
\]
The signed source density is a common constant times \(s^2/q\) times \(\int_d^e W(k)\,dk\), \(W=c_{\mathcal B}(k)c_{\mathcal B}(l)\). Common factors, including the literal \(s^2\), cancel in the fraction explained. The oracle fraction is exactly
\[
 \mathcal P_{\mathcal B}(d,q)=
 \frac{\int_d^e W(k)r(1-2de/(kl))\,dk}{\int_d^e W(k)\,dk}.
\tag{2}
\]
The coarea measure is already integrated over transverse orientation; no sign or absolute value is swapped in the polarization pairing. The ratio is also the sharp upper fraction for any additional common positive total-frequency anchor and pointwise for each fixed nonzero output \((\omega,\mathbf K)\).

Split at the midpoint and use symmetry. On the lower half \(l\ge q_0/2\), \(r\le C(d/k)^2\). For all \(\mathcal B\ge \mathcal B_0>0\) the numerator is at most \(C(d+\mathcal B^{-1})\), since \(c_{\mathcal B}(x)\le1+1/(\mathcal B x)\). The denominator is at least a constant times \(1+\log(1/d)/\mathcal B\) for small \(d\) by \(c_{\mathcal B}\ge1\) and \(c_{\mathcal B}(k)\ge1/(\mathcal B k)\). Constants and the harmless choice of units inside the log may depend on the annulus and \(\mathcal B_0\). This proves simultaneous smallness
\[
 \mathcal P_{\mathcal B}\le C\big[d+(\mathcal B+\log(1/d))^{-1}\big].
\]
To compute the exact leading constants, put \(k=dx\) on the lower half. Then \(l\to q\), \(z\to1-2/x\), and \(r\to1/(1+(x-1)^2)\). For \(\mathcal B=\infty\), dominated convergence gives half the numerator asymptotic to \(d\pi/2\), while the full denominator is \(q\). At fixed finite \(\mathcal B\), \(d\,W(dx)\to c_{\mathcal B}(q)/(\mathcal B x)\); the bound \(C(d+1/x)x^{-2}\) is integrable and gives half the numerator converging to \(c_{\mathcal B}(q)\pi/(4\mathcal B)\), since
\[
 \int_1^\infty \frac{dx}{x[1+(x-1)^2]}=\frac{\pi}{4}.
\]
The full denominator is asymptotic to \(2c_{\mathcal B}(q)\log(1/d)/\mathcal B\), either by the Bose product identity or by integrating the same soft endpoints without \(r\). The two asymptotics in the opening follow. At every fixed finite period **the remaining leading density equals the original leading density**, not just a pointwise residual with negligible phase-space measure. This yields an original-period falsifier using the same physical normalization and not a zero-temperature replacement of the norm.

## 3. Which extra tensor would be needed, and why regular bounded coefficients do not suffice

Let \(L\) be the bilinear from contracting each magnetic leg with the true total spatial momentum \(\mathbf K\) (the common normalization is still removed); in this basis
\[
 L=kl(1-z^2)\operatorname{diag}(1,0).
\]
Direct contraction gives
\[
 F_*=\frac{\tfrac12 s M+L}{kl}.
\tag{3}
\]
This free on-shell identity is a genuine alternative to scalar regression, not an interacting comparison. The same algebra holds on scattering when the second leg is annihilated: write \(\epsilon=-1\), \(\mathbf K=ku+\epsilon lv\), \(\omega=k+\epsilon l\) and \(s=2\epsilon kl(1-z)\); then \(M=-\epsilon\operatorname{diag}(z,1)\), \(L=kl(1-z^2)\operatorname{diag}(1,0)\) and \(F_*=\epsilon(\tfrac12s M+L)/(kl)\). No scattering contribution is needed for the preceding one-sided bound. Even bounded external frequency on the spacelike side need not limit \(k,l\), so a backward positive spatial heat multiplier cannot be claimed bounded there.

The factor \(1/(kl)\) in (3) is not dispensable by simply adding a normalized longitudinal stress with bounded coefficient. Allow any \(a=a(k,l,\mathbf K,\omega)\) multiplying \(M\) and any \(b=b(k,l,\mathbf K,\omega)\) multiplying \(L\) with \(|b|\le C_0\). Project orthogonally off \(M\) and bound the cross term against \(bL_\perp\). Because \(\|L\|/\|F_*\|\le\sqrt2 kl\), the possible additional reduction is bounded by \(2\sqrt2 C_0\) times the \(kl\)-average in the actual signed source measure. At every fixed finite period its numerator \(\int_d^e kl W(k)\,dk\) is uniformly bounded and its denominator grows like \(\log(1/d)\). Thus bounded longitudinal coefficients leave \(1-O_{\mathcal B,C_0}(1/\log(1/d))\) of the source in squared norm. A positive mesh power or an excellent **absolute** fit cannot substitute for this relative shell test.

In particular the two-contraction class includes rotation- and parity-invariant finite tensor polynomials in the two momenta with bounded scalar coefficients on the compact pair momenta, applied to transverse magnetic bilinears. To see this, all even Levi–Civita contractions can be reduced to Kronecker contractions. With two free indices the terms then reduce to a scalar dot contraction and products of \(ku\) and \(lv\). Transversality removes \(ku\) on its own leg and \(lv\) on its own leg; the remaining cross contraction is precisely \(L\). Scalar radial positive-flow multipliers preserve this reduction. This does not cover arbitrary inverse derivatives, extra time marks, parity-breaking probes or anisotropic boundary flows in a finite box.

Equation (3) identifies the missing structure explicitly: in the free theory one could use two inverse single-leg spatial derivatives and a longitudinal tensor, or preserve the electric information directly. The latter is the more falsifiable local strategy on actual Wilson pages: test an independently normalized two-temporal-slice, gauge-covariant electric–magnetic coarse pairing with an interacting Ward/commutator identity. Do not identify the compact covariant inverse Laplacian with the inverse energies in (3). The comparator neither establishes nor refutes the existence of such a genuinely nonlinear Wilson identity.

## 4. Scope and reproducibility

The short-arc quotient bounds matching errors and can be used for an admissible finite-box tensor or time-slice source if its hypotheses are proved. It does not give the residual comparison required to substitute a scalar spatial flow for the original source. This calculation uses whole-slice translation-covariant linear Abelian flow and the stated contractions; a general bounded within-box nonlinear measuring map is not declared impossible. The vacuum free vector correlator context is [Osborn–Petkos](https://arxiv.org/abs/hep-th/9307010). [Lüscher's Wilson flow](https://arxiv.org/abs/1006.4518) is a different, four-dimensional construction; its smoothing does not assert the required physical spectral regression for the present spatial-only flow. The projector algebra and free dispersion used here are established mechanics, not a scientific priority claim.

The exact [matrix and endpoint fixture](verify-maxwell-coarse-magnetic-polarization.mjs) checks 349,664 entries and 87,416 polarization projections from integer cross products in four frames, for both creation and scattering signs; 48 direct quadratures check the two endpoint asymptotics independently of the antiderivative. It also tests the exact rest and collinear matrices. The quadrature is a supporting check, not the proof or a Wilson numerical experiment. No comparison of the actual calibrated Wilson source to Maxwell is assumed. The log-soft, hidden-state, gapped-hot and surviving-neutral controls still require source-weighted interacting bounds, and no inference about the inverse-5/2 moment, null exclusion or the common mass gap follows.
