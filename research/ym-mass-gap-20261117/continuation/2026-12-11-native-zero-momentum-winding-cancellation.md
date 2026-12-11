# The retained winding terms cancel at separated times in the native zero-momentum scalar

December 11, 2026 UTC · Track A C/D1 · exact base 02bda872d90da7a8ac89e56914952d1cbd9563b9.

**Result.** In the actual periodic SU(2) **fixed-lattice weak-coupling limit**, use the complete fixed native scalar stencil and project to spatial momentum zero. The pure winding-angle contribution to the connected separated-time pairing is \(+12c_1c_2 K/V^2\); the surviving winding–Gaussian mixed contribution is **exactly its negative**. Their sum is supported only where the raw time stencils overlap on the circle. Here \(K\) is the spatial site count, \(N\) the original number of time slices, \(V=KN\), and \(c_1,c_2\) the two constant-curvature calibration coefficients (normally both \(c_\Psi\)). Neither term may be erased alone. This uses the actual center-weighted compact torus limit, not an independent Gaussian model chosen to discard the windings. The remaining fluctuation–fluctuation term is not controlled by this result, and no vanishing bound in the physical joint limit is proved.

## 1. Keep the literal scalar and its two quadratic legs

On an admitted nonwrapping fixed source stencil use the [literal fixed scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md#exact-finite-coefficients-and-a-verified-physical-anchor) \(\Theta_x=\alpha+a^{-4}b\,\Psi_x\) from the [pinned local section evaluation](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Local.lean). No running fit, change of section, or plaquette proxy. Study first \(F_{\beta,x}=\beta(\Psi_x-\Psi(I))\). Nonzero matched connected pairings for the literal \(\Theta\) multiply the thermal ones by the exact \((a^{-4}b/\beta)^2\), with separate factors if the reference coefficients of two sides differ. The additive constants cancel; we do not assume that the factor is harmless for an error in the thermal limit.

Let \(Q_x\) be the complete quadratic form of the fixed section on the collection of oriented linear curls in its local enclosing contractible box. Its flat first derivative vanishes by color invariance, and the gauge quotient lets one express the full quadratic form on curls: a pure-gradient direction is in its radical and every remaining local link direction is detected by the complete box curls. This is the [calibration used for the true fixed-stencil conditional](2026-12-10-native-trace-parallel-sheet-soft-weight.md#2-the-genuine-normalized-reference-mark-on-the-on-shell-mode). In particular, when **both** curl arguments are constant across the box, its symmetric polar form is \(c_\Psi\langle A,B\rangle\) in the six orientations and three colors. No statement that \(Q_x\) is a sum of pointwise squared faces is needed.

From the [actual compact periodic limit](2026-12-10-wilson-fixed-torus-log-winding.md#2-exactly-how-the-logarithmic-probability-is-distributed) and the [exact angular law](2026-12-11-wilson-winding-angular-covariance.md), the limiting thermal face array on this fixed torus is
\[
 B+H/\sqrt V.
\]
Here \(B=D\eta\) is the centered exact-curl Gaussian with covariance the orthogonal projection onto the periodic lattice curl range (unit quaternion convention), and \(H\) is spatially and temporally constant, independent of \(B\). Its six orientations satisfy
\[
 \operatorname{Var}(\|H\|^2)=12,\qquad
 \mathbb E|H_{0i}|^2=1\ (i=1,2,3).
\]
The convergence applies to \(F_{\beta,x}\) jointly and in the moments used below. For a concrete uniform-integrability check at fixed torus, tree-fix a contractible enclosing box for each fixed stencil. Every small link in this local gauge is paid by a finite plaquette filling, the vanishing first differential pays a quadratic price, and the part outside the chart is bounded by the same local maximum face price with enlarged fixed constants. The partition ratio supplies \(\sup_\beta\mathbb E e^{\beta S/2}<\infty\) on this fixed torus. This controls any fixed power of those scaled local prices. Spatial summation has only finitely many links at fixed lattice; it is not claimed uniformly bounded in the joint continuum limit.

For \(\widetilde F_t=K^{-1/2}\sum_{\boldsymbol x}F_{t,\boldsymbol x}\), polarize \(Q_x(B+H/\sqrt V)\) into a pure-fluctuation quadratic, a mixed linear term in \(B\), and the pure harmonic term. After centering:
- The pure-fluctuation part depends only on \(B\).
- The pure harmonic part is \(\sqrt K\,c_\Psi(\|H\|^2-\mathbb E\|H\|^2)/V\).
- The mixed term is \(2/\sqrt V\) times the spatially summed polar form with \(B\) and the constant \(H\), including **all** stencil offsets.

All cross covariances between these three kinds vanish in the limiting law: independence for the two pure pieces, one linear \(B\) against a function of \(H\) gives zero, and the remaining mixed versus pure \(B\) cubic moment of a centered Gaussian is zero. This last reasoning does not discard any term that is quadratic in \(H\) and quadratic in \(B\) in the final pairing.

## 2. The negative periodic repair in the exact curl projector

Let \(U_{t,i}=K^{-1/2}\sum_{\boldsymbol x} B_{0i}(t,\boldsymbol x)\) for each electric orientation, with the color index implicit. In the zero-spatial-momentum block a discrete Fourier mode with nonzero time frequency has curl image exactly the three electric directions: the symbol is \((e^{ik_0}-1)A_i\), while the magnetic rows vanish. At time frequency zero there is no exact curl at all. Consequently all averaged magnetic components vanish and the centered electric covariance is exactly
\[
 \mathbb E[U_{t,i}^a U_{s,j}^d]
 =\delta_{ij}\delta_{ad}\big({\bf1}_{t=s\ \mathrm{mod}\ N}-1/N\big).
\]
This is the orthogonal projector of the **complete** fluctuation Gaussian. Forgetting its missing time-zero component would replace the second term by zero and would leave the wrong winding signal. It is not an assumption of vacuum dominance; the underlying Gaussian is the full original finite periodic law in this limiting channel.

The mixed part of the first spatially averaged source now has the form
\[
 L_t=\frac{2}{\sqrt V}\sum_{r}\langle \ell_r(H), U_{t+r}\rangle ,
\]
with a finite set of genuine temporal face offsets from its enclosing box. For any constant electric input \(u\), putting \(U_{t+r}=u\) for all offsets gives the complete calibrated polar form, so
\[
 \sum_r\ell_r(H)=c_1 H_{\rm el}.
\]
This is an identity on the coefficients, not a replacement \(U\) by a fictitious constant exact curl. The second stencil similarly has totals \(c_2 H_{\rm el}\) and coefficients \(\ell'_r\); all high-pass parts retain zero total here even if their individual offsets contribute. At separated gaps no offset on the first stencil meets an offset on the second on the original circle. The exact projector therefore gives
\[
 \operatorname{Cov}(L_t,L'_s)
 =-\frac{4}{VN}\mathbb E\Big\langle\sum_r\ell_r(H),\sum_q\ell'_q(H)\Big\rangle
 =-\frac{12c_1c_2}{VN}
 =-\frac{12c_1c_2 K}{V^2}.
\]
The pure winding term is \(+12c_1c_2K/V^2\) by its actual \(\chi^2_6\) norm variance. The cancellation is exact in the limiting law at **every** separated gap. The full difference from the pure-\(B\) covariance at arbitrary gaps is the contact kernel
\[
 \frac{4}{V}\sum_{r,q}\mathbb E\langle \ell_r(H),\ell'_q(H)\rangle
                          {\bf1}_{t+r=s+q\ \mathrm{mod}\ N}.
\]
For the same stencil this kernel has nonnegative Fourier multiplier (the average squared modulus of its coefficient Fourier sum); we do not interpret it as a positive physical Bohr contribution. Linear time smears with mutually disjoint raw time supports preserve the cancellation by bilinearity. Dividing those smears by independent laboratory normalizers is legitimate only after their errors at their chosen scaling have actually been paid.

## 3. Distinct from a local score subtraction, and not generic

For any constant-form *diagonal* calibrated source with orientation totals \(w=(w_\alpha)\) (the literal scalar corresponds to \(c\mathbf1\)), the leading noncontact winding correction paired with \(w'\) instead equals
\[
 \frac{K}{V^2}\Big(w^T C w'-4\sum_{\alpha\ {\rm electric}}w_\alpha w'_\alpha\Big)
\]
where \(C\) is the exact winding covariance matrix. Here \(C\mathbf1=2\mathbf1\) and there are exactly three electric directions, giving the scalar cancellation above. For a single electric face price the bracket is \(5/3-4=-7/3\); for a single magnetic face price it is \(5/3\). Neither the identity for the scalar nor a staticity conclusion can be transferred to arbitrary sources, in particular not to the actual \(XX\) energy-density annulus. At nonzero spatial momentum the varying curl projection also changes the calculation. [The earlier local adjoint score identity](2026-12-02-native-coherent-conditional-score-is-contact.md) concerned imposed coherent response and a genuine integration-by-parts score. This calculation concerns **spontaneous** four-winding fluctuations and their mixed exact-curl contribution in the original periodic law; neither one alone is contact at spatial zero.

The surviving \(B\)-quadratic connected term, the true physical spectral density at nonzero or zero momentum after the prescribed reconstruction, and any loss upon simultaneously growing physical scales remain unbounded. The positive retained-means covariance from the last cycle is not contradicted; one explicit conditional mixed contribution cancels it here. Ordinary Maxwell projection geometry and the [known reduced zero-momentum mechanism](https://www.sciencedirect.com/science/article/pii/0550321385900641) are not priority claims. No eligibility for a physical mass-gap inference follows. Next pay the nonlinear original-Wilson remainder in a source-weighted way on growing periodic charts; neither a proof of uniform thermal cutoff removal nor tuning the vacuum dispersion is a substitute.

[Fixture](verify-native-zero-momentum-winding-cancellation.mjs): 288 signed coefficient and circle cases, 7,200 exact separated identities, 1,440 contact identities, 180 independent Fourier projection checks and 36 non-scalar orientation cases. No fitted weights or separate referee.
