# The literal site source survives hard midpoint compression along a regular magnetic path

December 11, 2026 UTC · Track A C/D1 · base 891c4ecc6ac9501b8d565f7e3616743ea5558d36.

**Result.** The [momentum-preserving color comparison](manuscript-partial-color/EQUIVARIANT-WILSON-FREQUENCY-DELETION-2026-12-11.md) now applies directly to the genuine **site-marked** Wilson stress packet. The unmodified site core is kept at each assessed magnetic coupling; one does not transport it from the midpoint with an unverified source identification. For a bounded regular spatial Wilson action change, the exact one-step rarity bound transfers uniformly with a cost depending on the variation of one slice, not an exponential in the entire period or a lower bound on heat eigenvalues. This yields a finite comparison for the change of the literal signed frequency test, and an explicit true magnetic susceptibility comparison at the unchanged period. These are preservation results, not attenuation inside the typical surviving sector.

## 1. Retain both coordinate realizations and the correct source

At a fixed compatible page use the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349), written \(T=R^*R\) at the site, \(A=RR^*\) at its kinetic midpoint. Use the same harmless fixed scalar for both, and restrict to their positive physical supports. \(R\) is injective with dense range on these supports. In the Wilson construction \(R=K^{1/2}\Pi M\) with \(M\) the spatial half-action multiplication, \(\Pi\) the Gauss projector and \(K\) the real kinetic convolution. A bounded real gauge-invariant spatial action multiplier \(W\) commutes with \(M\) and \(\Pi\), so
\[
 R_\theta=R e^{\theta W/2},\quad T_\theta=R_\theta^*R_\theta,\quad
 A_\theta=R_\theta R_\theta^*
\]
are the exact site and midpoint Wilson transfers for this **same** deformation (use the sign convention appropriate to the spatial factor). We are not changing the kinetic coupling or replacing a gauge slice. Adding a constant to \(W\) cancels from all normalized comparisons.

Let \(P\) be the genuine rare midpoint projector of the equivariant construction, \(Q=I-P\), held fixed throughout. For finite penalty \(s\) set
\[
 S_{s,\theta}=e^{-sP/2}R_\theta,\quad
 C_{s,\theta}=S_{s,\theta}^*S_{s,\theta}
       =R_\theta^* e^{-sP}R_\theta,\quad
 A_{s,\theta}=S_{s,\theta}S_{s,\theta}^* .
\]
The true hard comparison at the midpoint is \(Q A_\theta Q\); the site operator is instead \(C_{\infty,\theta}=R_\theta^* Q R_\theta\). It is **not** the result of inserting the same \(Q\) in the site chart. With \(U_{s,\theta}\) the exact polar unitary at finite s, or the support partial isometry at infinity, the two operators have the same nonzero spectral data and \(\operatorname{Tr}C_{s,\theta}^N=\operatorname{Tr}A_{s,\theta}^N=Z_{s,\theta}\). No inverse heat occurs in the definition of the polar map. For a translation-invariant W and equivariant P both \(R_\theta\) and \(S_{s,\theta}\) intertwine the original translations, so this comparison preserves the actual momentum labels.

Fix the [literal temporal-gauge site core](2026-12-11-native-temporal-gauge-marked-core.md) \(B_\theta\) at the current deformation, with its actual local signed coefficients, body length c, and true blank lengths \(l,r>0\), \(l+c+r=N/2\). In particular no site-to-midpoint identification of native stress coefficients is assumed. The site oriented vector is
\[
 z_{s,\theta}=C_{s,\theta}^{\,l} B_\theta C_{s,\theta}^{\,r}/\sqrt{Z_{s,\theta}} .
\]
At s=0 this is the original site packet. At infinity the corresponding midpoint packet is obtained by transporting the entire normalized \(z_{\infty,\theta}\) with \(U_{\infty,\theta}\) on both ends. This transports the original site mark **as an operator on the retained support**, not as a new local midpoint plaquette. If \(R_\theta^* Q R_\theta\) has a site kernel, both true guards put \(z_{\infty,\theta}\) on its positive support; no value of the two-clock ratio on the doubly discarded corner is needed. The same near-zero test \(H_{s,\theta}\) is the signed source quadratic form in the positive Lorentzian of the relative clock at physical time \(ah\), with a fixed frequency center in a genuine momentum channel. No sharp cutoff continuity is inferred.

## 2. Uniform true rarity across a finite, ordinary magnetic change

At the original period write
\[
 Z_\theta=\operatorname{Tr}T_\theta^N,\qquad
 D_\theta=R_\theta^* P R_\theta,\qquad d_\theta=\|D_\theta\|_{S_N}/Z_\theta^{1/N}.
\]
For the equivariant threshold \(\widehat P=1_{(b,1]}(\overline P)\) from [the translation comparison](manuscript-partial-color/EQUIVARIANT-WILSON-FREQUENCY-DELETION-2026-12-11.md), positive order gives \(R^*\widehat P R\le b^{-1}R^*\overline P R\), and Schatten convexity and translation equality price the latter with the original marked half-step norm. Thus \(d_0\le\Delta^2/b\) from the actual Wilson half-step estimate. This uses the **one-step ideal**, which is stronger information than an unweighted rare occupation alone.

Because \(D_\theta=e^{\theta W/2}D_0e^{\theta W/2}\) and \(A_\theta\) is bounded below in operator order by the scalar lower bound of \(e^{\theta W}\) times A, minimax eigenvalue ordering and the ideal property yield
\[
 d_\theta\le e^{|\theta|\operatorname{osc} W}d_0,\qquad
 p_\theta:=\operatorname{Tr}(P A_\theta^N)/Z_\theta
     =\operatorname{Tr}(D_\theta T_\theta^{N-1})/Z_\theta
     \le d_\theta.                                        \tag{1}
\]
For the first bound choose \(W-(\sup W+\inf W)I/2\), a harmless scalar change in the transfer; the factor applies to a single step even in the **original N-period norm**. It is not \(e^{N|\theta|\operatorname{osc} W}\). The second inequality is same-period Hölder. This extension of the rarity comparison does not assume that the original isotropic bound is uniformly known separately at a new anisotropy. It controls an interval of true finite bounded relative magnetic variation directly from the exact original input. If \(\operatorname{osc} W\) is extensive during refinement, (1) retains that cost; no unrestricted regular variation is declared small.

## 3. The site degradation uses genuine half-step rows

At fixed theta suppress that index. The exact derivative is
\[
 C'_s=-C_s^{1/2}P_s C_s^{1/2},\qquad
 P_s=U_s^* P U_s .
\]
For finite s this is an orthogonal projection and its same-period weight is
\(\rho_s=\operatorname{Tr}(P_s C_s^N)/Z_s=\operatorname{Tr}(P A_s^N)/Z_s\le e^{-s}p/(1-Np)\), by the convex affine trace argument on the midpoint's dual operator. Here \(P_s\) changes with s; the **instantaneous** derivative neither freezes it nor differentiates through an inverse of \(C_s\). The product derivative of \(C_s^h\) is the negative sum of the h midpoint rows \(C_s^{j+1/2}P_s C_s^{h-j-1/2}\), \(0\le j<h\). For the true relative clock their coefficients are the products of two paired bounded multipliers \(F_{(j+1/2)/h}\), \(F_{1-(j+1/2)/h}\) applied to the commutator \(-[P_s,\cdot]\), including the factor 2:
\[
 {\cal Q}'_s=-2\sum_{j=0}^{h-1}
      F_{(j+1/2)/h}[P_s,\cdot]F_{1-(j+1/2)/h}.
\]
This follows by regularizing the two-clock denominator with a positive scalar as in the [exact original clock derivative](2026-12-11-native-wilson-magnetic-clock-derivative.md), inserting the actual product rows, and taking the strong dominated limit. The two heat clocks stay positive for finite s, and the row multipliers stay bounded; no lower spectral bound for the sum of the two heats is needed. These are middle-of-step weights, not the trapezoidal rows of a site multiplier congruence.

The same-period [Araki inequality](https://doi.org/10.1007/BF01045887) charges a split \(C_s^i P_s C_s^j\) in the \(S_{N/(i+j)}\) norm by \(Z_s^{(i+j)/N}\rho_s^{(i+j)/N}\) when \(0<i+j\le N/2\). This applies to every half-step row of each blank; the number of rows is the real blank length. The two rotated vectors in the Lorentzian resolvent derivative use actual equal guard shares around the remaining projector, and the bounded-variation resolvent estimate charges only \(1/\delta\) after multiplication by the Lorentzian coefficient, as in the [paired resolvent comparison](manuscript-partial-color/EQUIVARIANT-WILSON-FREQUENCY-DELETION-2026-12-11.md). With \(\kappa=\gamma/N>0,\ \gamma\le\min(2l,2r,N/2)\), \(u=1-Np>0\), and \(M=Z_\theta^{-c/N}\|B_\theta\|_{S_{N/c}}\,u^{-c/N}\), the original **site** result is
\[
 |H_{\infty,\theta}-H_{0,\theta}|
 \le M^2\!\left\{2N[(p/u)^{l/N}+(p/u)^{r/N}+p/(2u)]
     +\frac{C_\kappa h}{\delta\kappa}(p/u)^\kappa\right\}.   \tag{2}
\]
In detail, differentiate the two blank powers while \(B_\theta\) is held fixed with respect to the deletion parameter, obtaining a source derivative norm bounded by \(M[l\rho_s^{l/N}+r\rho_s^{r/N}+N\rho_s/2]\), including the derivative of the denominator. Integrate the exponentially decaying scores and the strong resolvent estimate. The hard limit of the normalized source holds in its stated Schatten factorization; the positive-support cutoff on the two-clock sum treats the hard-limit zero extension. For a fixed original \(c=N/4\) block the tested signed four-mark budget can be used. If the full source is changed with \(\theta\), use its own literal \(B_\theta\) at each endpoint and pay its guard budget there; no derivative matching is obtained by dividing (2) by an arbitrarily small magnetic step. The finite change between two actual magnetic couplings is compared at the sum of the two errors. Polarization also carries the matched signed cross test when both sites' **full** core supports fit the same prescribed guard.

## 4. An exact regular magnetic response comparison, separate from spectral decay

The hard compressed midpoint satisfies
\[
 \partial_\theta(Q A_\theta Q)
      =(Q A_\theta Q)^{1/2}\widehat W_\theta(Q A_\theta Q)^{1/2},\qquad
 \widehat W_\theta=U_{\infty,\theta} W U_{\infty,\theta}^*
\]
on the retained midpoint support. This is the literal effective regular magnetic score (obtained from \(Q R_\theta W R_\theta^*Q\)), not \(QWQ\) in an unmatched coordinate chart. Its trace comparison can be done entirely at the site with bounded uncompressed \(W\) since the site hard transfer is \(e^{\theta W/2}(R^*Q R)e^{\theta W/2}\). Thus the pressure derivatives in both models use the same spatial direction, variance centering and clock exponent. For \(G=T_\theta\) or \(G=C_{\infty,\theta}\), with \(m_G=\operatorname{Tr}(W G^N)/\operatorname{Tr}G^N\),
\[
 \partial_\theta^2\log Z_G
    =N\sum_{j=0}^{N-1}
       \left[\frac{\operatorname{Tr}(W G^j W G^{N-j})}{\operatorname{Tr}G^N}-m_G^2\right].
\]
This exact response formula uses the **full site space**, including G^0=I, and follows by the congruence product rule and cyclicity, not by interpreting the compressed weights as an ordinary probability on link configurations.

When this formula is transported to the hard midpoint, each positive-power gap transports with \(\widehat W\), but the j=0 term transports \(\widehat{W^2}=U_{\infty,\theta}W^2U_{\infty,\theta}^*\), not \(\widehat W^2\). There is an additional nonnegative susceptibility contribution
\[
 N\,\operatorname{Tr}[(\widehat{W^2}-\widehat W^2)(Q A_\theta Q)^N]/Z_{\infty,\theta},\qquad
 \widehat{W^2}-\widehat W^2=U W(I-U^*U)W U^* .
\]
Thus differentiating a hard effective flow as though its magnetic score were the only fixed factor can miss a true virtual excursion through the eliminated site corner. A strictly positive two-state test proves it need not be small merely because P is thermally rare: take rows of \(R\) equal to \((1,1)/\sqrt2\) and \(\epsilon(1,-1)/\sqrt2\), let P discard the second midpoint row, and take \(W=\operatorname{diag}(-1,1)\) at theta=0. Then \(p=\epsilon^{2N}/(1+\epsilon^{2N})\), \(\widehat W=0\), and \(\widehat{W^2}=1\). The hard transfer has sole nonzero eigenvalue cosh(theta), so its exact susceptibility is N at theta=0, entirely in the extra term. This is a finite positive-transfer control, not a claim that this term has the same size in the actual Wilson field.

For any fixed one- or two-insertion trace in this formula telescope the genuine *unmarked* powers. Each changed step costs \(d_\theta\|W\|_\infty^k Z_\theta\) for k inserts by Hölder: \(0\le C_{\infty,\theta}\le T_\theta\) pays all remaining heat factors by ordered eigenvalues and \(T_\theta-C_{\infty,\theta}=D_\theta\) supplies the \(S_N\) factor. There are N terms. The same calculation without insertions bounds the partition change by \(N d_\theta Z_\theta\). Use the separately normalized compressed statistic bounded by \(\|W\|_\infty^k\) to charge the denominator change, rather than dividing by a dangerously small \(Z_{\infty,\theta}/Z_\theta\). Thus the normalized first or second uncentered moment difference is at most \(2N d_\theta\|W\|_\infty^k\). Centering pays at most another \(4N d_\theta\|W\|_\infty^2\) for each covariance. After subtracting a common scalar from W,
\[
 \left|\partial_\theta^2(\log Z_{\infty,\theta}-\log Z_\theta)\right|
  \le 6N^3 d_\theta\,\inf_{c_0\in\mathbb R}\|W-c_0 I\|_\infty^2 .        \tag{3}
\]
At \(\theta=ag\) the real derivative in g multiplies this by \(a^2\); with fixed period \(Na\) this is \(O(Nd_\theta)\) times explicit physical factors. This is a genuine original-period control on the **change caused by compression**, not an independently small regular susceptibility. Small normalized rare-angle error can pay polynomial demands, subject to the actual \(B_\theta\) or W envelope and true physical guards.

**Controls and decision.** The [actual compact rotor](2026-12-11-wilson-rotor-retained-magnetic-score.md) retains its usual order-one regular response in this comparison; the [static susceptibility obstruction](2026-12-03-actual-magnetic-tangent-infrared-obstruction.md) still prevents turning that response into inverse-frequency suppression. No bound on broad neutral transmission follows just because (2) and (3) preserve the original quantities. Hidden high common energies have not been dropped, source normalization stays inside the mark, and Maxwell, gapless logarithmic, coherent-curvature, perimeter, rare-source and signed-cycle controls remain applicable. Next test a signed transition of \(\widehat W_\theta\) against the **literal** transported original stress, pay the regular spectrum/retained covariance rather than another rare penalty, and avoid identifying a pressure curvature with a physical scalar spectral moment. Inverse-5/2 summability, separate null exclusion, dense common threshold and continuum existence remain open, as does manuscript originality.

**Verification.** [Independent finite-matrix check](verify-native-site-compressed-regular-magnetic.mjs) tests 144 literal site packet/relative-clock derivatives against finite differences, 144 exact current-pressure score and susceptibility comparisons, 36 hard-site counterparts via a separate rank-one calculation, 36 common-tilt one-step ideal comparisons, and six independent hard-limit virtual-excursion controls. Noncommuting two-frame operators are used, with genuine different site and midpoint coordinates. The numeric fixture avoids the limiting inverse by separately computing the hard rank-one result; neither it nor the proof is an external referee.