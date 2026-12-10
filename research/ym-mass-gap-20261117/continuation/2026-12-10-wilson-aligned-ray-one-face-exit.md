# Why the co-varied Wilson action source suppresses a collapsing thermal band

December 10, 2026 UTC · Track A D1 · exact base eebba89171301d0ae2df651c973260e9b9427135. This is a genuinely interacting anisotropic compact Wilson **control** on the fixed physical Gauss space, not the pinned isotropic four-dimensional stress trace.

**Advance.** For the earlier compact Wilson sequence with collapsing inter-slope frequencies \(\omega\asymp\beta^{-7}\), the co-varied action derivative has complete cross-slope matrix norm \(O(\beta^{-7})\), not merely the previous \(O(\beta^{-1})\). Its original-period strict-positive spectral mass between distinct slopes is \(O(\beta^{-14})\), enough to pay the inverse-**frequency** moment of order 2 on these selected bands. The mechanism is that a **single true magnetic plaquette cannot exit the eight-fundamental cluster into any of the dangerously close Casimir-24 kinetic sectors**. Its first exit uses a larger energy denominator. A convergent effective residual on the whole original cluster identifies the second-order returns that remain to be tested. This is an interacting transfer estimate, not a new light-front reformulation. It makes no claim for same-slope splittings, other thermal energies, nonzero physical momentum, or the native inverse-invariant-mass moment.

## 1. Actual ray, complete cluster, and the one-face prohibition

Use the [matched magnetic derivative setup](2026-12-10-wilson-magnetic-derivative-low-band.md) at fixed spatial side seven. For fixed \(\beta\), let \(T_\tau=M_\tau K_\tau M_\tau,\ M_\tau=e^{\tau V/2}\), where \(V\) sums the genuine fundamental compact spatial plaquettes and \(K_\tau\) is the native normalized temporal Wilson convolution with coupling \(x=\beta+\beta^2\tau\) on x links, \(\beta\) elsewhere. Evaluate at \(s=\beta^{-8}\), spacing \(a=\beta^{-1}\) and original even-compatible period \(N\), \(Na\to B>0\). Work entirely on the invariant Gauss Hilbert space. \(K_\tau\) preserves the exact Peter–Weyl pattern projections and the total Casimir projection. Write \(P\) for **all** states with exactly eight highest labels 1 and the rest 0, \(Q=1-P\), and \(k=r_1(\beta)^8\) so \(T_0P=kP\). The native [physical-clock calculation](2026-12-10-wilson-hamiltonian-clock-detuning.md) gives a kinetic complement gap \(g\gtrsim\beta^{-3}\) at \(k\). It persists for \(0\le\tau\le s\) because \(\|K_\tau-K_0\|\le C\beta s=o(g)\). The earlier genuine magnetic slope result gives the exact moving cluster \(P_s\), \(T_s-k=O(s)\) on it, and finitely many moving subbands whose distinct limiting slopes are those of \(S=D+PVP\), \(D=\frac12P\sum_{e\parallel x}j_e(j_e+2)P\).

Give the four edges of one spatial elementary plaquette outward or inward orientations as in the actual multiplication operator. The fundamental is self-dual. For a state in \(P\), suppose \(a_p\) of the face's four edges were occupied by label 1 and \(b_p\) are raised to 2. The Clebsch–Gordan product \(V_1\otimes V_1=V_0\oplus V_2\) only allows \(1\to0,2\) on occupied links; the others go \(0\to1\). The change in the **kinetic Casimir label**, not in true physical energy, is
\[
 \Delta=3(4-a_p)-3(a_p-b_p)+5b_p=12-6a_p+8b_p.
\]
With \(0\le b_p\le a_p\le4\), \(\Delta=0\) forces \(a_p=2,b_p=0\), leaving exactly eight fundamentals, hence still in \(P\). Site Gauss projection preserves label patterns; it cannot undo this exclusion. Let \(\Pi_c\) be the physical projection for total Casimir \(c\). Then \(QVP\) has support only in finitely many patterns (labels at most 2) with \(c\ne24\); in fact \(Q\Pi_{24}VP=0\) **on the full \(P\)**, irrespective of intertwiner. Every relevant one-face denominator is of order \(\beta^{-1}\) by the fixed-label Bessel expansion and the given weak anisotropy. The global gap \(\beta^{-3}\) must still be used at higher order; we do not delete the close sector.

## 2. Upgrade the actual cluster displacement

Let \(\Omega=P_sP(PP_sP|_P)^{-1/2}\) be the canonical isometry from \(P\) onto \(P_s\), \(X=Q\Omega,\ Y=P\Omega\), \(D_s=Q(K_s-k)Q|_Q\), \(W_s=T_s-K_s\), and \(H_s=\Omega^*(T_s-k)\Omega\). Invert \(D_s\) only on \(Q\), with norm at most \(C/g\). Operator-norm Taylor in the bounded magnetic \(V\) gives \(W_s=(s/2)\{V,K_s\}+O(s^2)\). Write \(L_s=Q\{V,K_s\}P/2\). It has the same allowed one-face support because \(K_s\) preserves the representation patterns; \(\|D_s^{-1}L_s\|\le C\beta\). The exact block from \(T_s\Omega=\Omega(k+H_s)\) is
\[
 D_s X=X H_s-Q W_s P\,Y-Q W_s Q\,X .
\]
Since \(\|H_s\|=O(s)\), \(\|Y\|\le1\), and \(\|W_s\|=O(s)\), absorption of \(O(s/g)\|X\|\) gives
\[
 \|X\|=O(s\beta+s^2/g)=O(s\beta),\qquad
 X=-s D_s^{-1}L_s+O(s^2\beta/g). \tag{1}
\]
For the second assertion use \(Y=(I_P-X^*X)^{1/2}\), so replacing it by \(I_P\) costs \(O((s\beta)^2)\), together with the \(s^2/g\) Taylor remainder and the \(O(s\|X\|/g)\) terms. All constants refer to this fixed spatial lattice. No uniform bound on bath couplings at growing spatial volume was used.

## 3. A same-transfer derivative estimate and its effective signed coefficient

The source of interest is the **co-varied** honest action derivative \(J_{\rm ray}=T'_s/\|T_s\|\). The derivative of a scalar transfer normalization adds a term diagonal in \(T_s\), irrelevant between distinct levels. At the chosen \(s\), subtract the exact function \((T_s-k)/s\), which has zero entries between distinct moving spectral bands. The remainder has the exact identity
\[
 T'_s-\frac{T_s-k}{s}
  =\frac1s\int_0^s v T''_v\,dv-\frac{T_0-k}{s}. \tag{2}
\]
This is a parameter derivative at fixed \(\beta\), not a derivative of the physical time lag.

For completeness, the one-link Haar-trace coordinate \(t=\Re U\) has density proportional to \(e^{xt}(1-t^2)^{1/2}\). The positive variable \(x(1-t)\) tends in all fixed moments to Gamma(shape \(3/2\), rate \(1\)), by changing variables in the compact Haar density and exponential domination. Its central third moment tends to 3. For \(f_j(t)=U_j(t)/(j+1)\), \(f_j'(1)=j(j+2)/3\) and \(r_j(x)=\mathbb E_x f_j(t)\). The second derivative of this expectation is its centered covariance with \((t-\mathbb E_x t)^2\). Expanding the fixed polynomial at 1 therefore gives \(x^3 r_j''(x)\to-j(j+2)\); the quadratic remainder costs \(O(x^{-4})\). In particular on \(P\), uniformly \(0\le v\le s\), \(\beta^{-1}P K''_v P\to-2D\) and \(P K'_v P=O(1)\). Products of fixed-label first derivatives in the tensor product are \(O(1)\) and do not contribute after division by \(\beta\). The differentiated-kernel \(L^1\) bounds are \(\|K_v'\|=O(\beta)\), \(\|K_v''\|=O(\beta^2)\): the centered score and its centered-square derivative have sizes \(O(x^{-1})\) and \(O(x^{-2})\) before the \(\beta^2\) ray rescaling. Use the same bounds for the finite product. In \(P T''_v P/\beta\) the bounded magnetic terms either sandwich \(K_v\), use \(K'_v P=O(1)\), or cost \(O(s\beta^2)/\beta\) from replacing \(M_v\) by \(I\). Therefore this compressed second derivative also tends to \(-2D\). Using (1) to replace \(P\) by \(\Omega\) changes the scaled second derivative by \(O(s\beta^2)\). The first term of (2) has scaled limit \(-D\) after compression and division by \(s\beta\).

Since \(T_0-k\) annihilates \(P\), the other term in (2) depends only on \(X^*(K_0-k)X\). Substituting (1) in that form costs \(o(s^2\beta)\): the crossed error divided by \(s^2\beta\) is \(O(s\beta/g)\), and the square error is \(O(s^2\beta/g^2)\), both tending to zero. On each actual one-face target, \(\beta(K_s-k)\) and \(\beta(K_0-k)\) tend to \(-(c-24)/2\), and \(L_s\to QVP\). Hence the operator-norm limit on the finite \(P\) space is
\[
 \frac{\Omega^*\,[T'_s-(T_s-k)/s]\,\Omega}{s\beta}
 \ \longrightarrow\
     -D +2\sum_{c\ne24}\frac{P V\Pi_c V P}{c-24}. \tag{3}
\]
The sum has only the finitely many actual allowed one-face target labels. Its terms can have either sign; it is **not** an entrywise positive effective interaction. In particular a cancellation in the leading splitting \(D+PVP\) did not by itself give (3). The larger first-exit denominator raised the rate of the real interacting correction. \(\|T_s\|\to1\) preserves the scaling for the normalized insertion.

## 4. Original-period spectral impact and boundaries

Between any two distinct limiting slopes of the *full* \(S\), physical transfer energy differences in the proper orientation are comparable to \(s/a=s\beta\), in a fixed bounded energy band near 12. There is no claim about differences within one moving slope band. Equation (2) subtracts an operator diagonal on these bands' true spectral resolution, so (3) yields their actual off-block matrix norm \(O(s\beta)\). Finite rank of \(P\), uniform compact-band energies and the [established exact original-period denominator and blank guard](2026-12-10-wilson-magnetic-derivative-low-band.md) bound their summed guarded forward spectral mass by \(C(s\beta)^2\). More explicitly, for positive cross-slope differences,
\[
 \sum_{i,j\ {\rm different\ slopes}}\omega_{ij}^{-q}
       \frac{\lambda_i^{N-2}}{Z_N}e^{-2h_0 a\omega_{ij}}
       |(J_{\rm ray})_{ij}|^2
 \le C_q (s\beta)^{2-q},\qquad 0\le q\le2 .
\]
For \(q<2\) this part vanishes. The actual single-face derivative of the previous study has order-one weight at these frequencies, so this is a source-selective compensation on the very same transfer. Subtracting the exact plateau could never give it. The ray main contribution becomes a controlled *time primitive* here only on the separated slope sectors, not on same-slope Bohr pairs. The entire source uses a prescribed uniform magnetic/electric variation at **zero spatial momentum** in this fixed-box Hamiltonian-clock comparison. Neither that observable nor the exponent on \(\omega\) equals the physically normalized stress's annular invariant-mass estimate. No ultraviolet and volume uniformity, absence of hidden states, treatment of the retained exterior, or dense physical gap is inferred. A suitable massless model may satisfy a source-cancellation identity while other modes remain, so this cannot certify mass generation.

**Decisive next step.** Examine the actual native signed insertion's analogue of (2), with quantified fixed-physical-region relative couplings; without such alignment a local derivative can retain the soft band. In this control, the finite operator (3) is now an independent arbiter for within-slope or stronger-than-order-two proposals. A coefficient vanishing only on the chosen pair is not a whole-source result. Do not infer near-null annular decay or general trace on a four-dimensional refinement from this anisotropic case. [Fixture](verify-wilson-aligned-ray-one-face-exit.mjs): 81 exact face channels (75 nonresonant), 32 separately scaled three-state Schur checks. Computational checks corroborate the mechanism only; no separate referee or new native spectral declaration.
