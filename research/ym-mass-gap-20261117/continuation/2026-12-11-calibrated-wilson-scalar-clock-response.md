# Exact electric–magnetic cancellation and a surviving calibrated scalar Wilson coefficient

December 11, 2026 UTC · Track A D1 · base 7a374e4be02f473f9e3164c7683339950818284c.

**Result.** In the full compact SU(2) Wilson transfer on the [fixed spatial even torus](2026-12-11-spatial-scalar-wilson-magnetic-return.md), differentiation in the uniform temporal coupling cancels the leading uniform magnetic return in a matched time-scale variation. Calibration against the actual fundamental kinetic factor cancels one more lattice power. The first remaining cubic-scalar coefficient is nonzero, −2273/26460. This is a signed exact transfer calculation for a defined anisotropic scale mark, not a substitution for the original isotropic stress trace.

## Original transfer, genuine matched variations

On the physical Haar space let \(T=e^{uV/2}K_\beta e^{uV/2}\), \(V=\sum_p\chi_1(U_p)/2\) over all spatial faces, and kinetic eigenvalues products of \(r_j=I_{j+1}(\beta)/I_1(\beta)\). Fix even \(L\ge12\), \(a=1/\beta\), \(\tau=-\frac23\log r_1\sim a\), \(u=\beta^{-20}\), and \(Na\to B>0\). For \(x=a\) or \(\tau\), let \(D_x=x\partial_x+u\partial_u\) and \(J_x=D_xT/(x\|T\|)\). These are derivatives in the two-parameter family preserving \(u/x\), **evaluated on** the sequence, not its tangent derivative. They insert a real signed combination of actual uniform temporal and spatial coupling derivatives. A scalar normalization derivative is proportional to \(T\) and has zero interband block.

Use the entire isolated eight-fundamental cluster \(P\), \(k=r_1^8\), and the exact normalized strip orientation sums \(A,B\) of the linked calculation. Write \(\psi_\pm=(A\pm B)/\sqrt2\); they have slopes \(\pm1/8\) of \(S_1=PVP\), are Gauss singlets of zero momentum, and are invariant under the whole spatial cubic group. Use the normalized witnesses \(w_\pm\) projected into the *whole* moving slope groups in canonical coordinates and transported to the original Haar space. Both group energies tend to 12, their positive intergroup frequencies are \((1/4+o(1))u/a\), and the vacuum gap in this restricted fixed-spatial sequence tends to 6.

## Differentiate the complete cluster, not a chosen two-state model

The [full transfer expansion](2026-12-11-spatial-scalar-wilson-magnetic-return.md#4-a-strict-positive-physical-frequency-cost-not-an-electric-label) reads
\[
 F/k=I+uS_1+u^2S_2(\beta)+O_L(u^3\beta^{12}),\quad
 S_2=\tfrac12 S_1^2+\sum_{\lambda\notin P}\tfrac12\coth(\log(k/\lambda)/2)\,PV\Pi_\lambda VP .
\]
Only the finite directly coupled complementary labels occur in the displayed coefficient; the actual transfer is not truncated. The isolation \(c_L\beta^{-3}\) gives a common \(u\)-disk of radius \(c'_L\beta^{-4}\) locally in β. The one-link β derivative of the normalized convolution density is \((v-\mathbb E_\beta v)\) times the density, \(|v|\le1\); hence \(\|\beta\partial_\beta K_\beta\|=O_L(\beta)\). Differentiate a fixed local Riesz contour: two resolvents and its length give an \(O_L(\beta^4)\) bound on the logarithmic clock derivative of the projection. This also bounds the derivative of the canonical map (via its convergent power series in the projection difference), normalized block and Taylor remainder by Cauchy's estimate, the latter \(O_L(u^3\beta^{16})\). Here \(\tau/\tau'=O(\beta)\). The \(P\)-block of the canonical frame derivative starts at \(u^2\), because its linear term and its β derivative are off-diagonal relative to the fixed \(P\). Its bound \(O_L(u^2\beta^{12})\) yields only \(O_L(u^3\beta^{12})\) upon commuting with \(F=kI+O_L(u)\); the pure \(u\partial_u\) term obeys the same bound. All these remainders are \(o(u^2a)\).

Subtract \(F/k-I\) from \(D_x(F/k)\) across the current slope groups, where that subtracted operator is identically zero. Up to the stated errors the resulting block is \(u^2(S_2+x\partial_x S_2)\). The constant normalization term from k also vanishes there. The current groups differ from the base slope projections by \(O_L(u\beta)\) (separated slopes, \(S_2=O_L(\beta)\)). Thus the cross contribution of \(\tfrac12 S_1^2\) is \(O_L(u^3\beta)\), not assumed identically zero in the moving basis.

## Exact cancellation and the residual coefficient

[Fixed-label Bessel asymptotics](https://dlmf.nist.gov/10.40.E1) give, with \(e_j=j(j+2)/2\),
\[
 -\log r_j=e_ja+\tfrac12e_ja^2+(\tfrac38e_j-e_j^2/6)a^3+O_j(a^4),\quad
 \tau=a+\tfrac12a^2+\tfrac18a^3+O(a^4).
\]
The first derivative follows from the Bessel derivative recurrence and the fixed-label expansions to additional order. A face sharing \(t\) occupied fundamental links, of which \(m\) are raised to label two, has complementary energy difference \(d=6-3t+4m\ne0\), and \(\log(k/\lambda)=d\tau-\frac53 m\,\tau^3+O(\tau^4)\). Thus its half coth coefficient is
\[
 (d\tau)^{-1}+\tau\big(d/12+5m/(3d^2)\big)+O(\tau^2).
\]
The operator \(1+\tau\partial_\tau\) kills the inverse term and doubles the linear coefficient. In the bare clock the corresponding expansion starts \(1/(da)-1/(2d)+O(a)\), so \(1+a\partial_a\) instead leaves the constant \(-1/(2d)\). Pure magnetic variation lacks this cancellation.

Let \(C\) have the virtual weights \(d/12+5m/(3d^2)\), with the two spatial face factors and the exact Haar norm marginals from the [linked scalar calculation](2026-12-11-spatial-scalar-wilson-magnetic-return.md#2-the-actual-virtual-magnetic-matrix). The per-face returns at \(t=0,1,2,3,4\) are \(1/8,103/784,291/2048,59/432,1/10\). Off-diagonal same-type orbit terms are disjoint entering/leaving face exchanges by the existing center-parity classification; their two intermediate denominators have opposite d, their contraction numerators match, and neither raises a link (so their \(d/12\) terms cancel). Cross-type terms vanish by the even torus center symmetry. The exact orbit counts give the difference \(C_A-C_B=2(1/8-103/784-59/432+1/10)=-2273/26460\). The uncalibrated case uses the earlier magnetic witness \(\langle\psi_+,R\psi_-\rangle=-19/840\) multiplied by \(-1/2\). With \(k/\|T\|\to1\) and the factor \(2\) in the calibrated derivative, this yields
\[
 \langle w_+,J_a w_-\rangle=(19/1680+o(1))u^2/a,\quad
 \langle w_+,J_\tau w_-\rangle=(-2273/26460+o(1))u^2.
\]
The entire selected intergroup ideal has the same respective upper orders at fixed \(L\), by the operator expansion and finite group dimensions. No energy saddle or normalization is deleted.

## Actual same-period result and limits

The previous kinetic tail domination and original-period partition comparison are unchanged since \(\tau/a\to1\). The fixed positive guards taken in that original period cost finite nonzero factors on the common energy 12 bands. Their pair weights therefore have orders \(u^4/a^2\) and \(u^4\). The calibrated band's inverse **Bohr-frequency** power \(p>80/19\) diverges along this particular moving sequence despite its vanishing total weight, and a static subtraction cannot remove it. This is not a statement about the limiting invariant mass measure; no regulated-to-continuum exchange is justified by the moving-band example. No exchange with increasing spatial volume is allowed either.

This shows both a real cancellation missed by the purely magnetic estimate and a precise falsification of exact cancellation from scalar time matching alone. The anisotropic fixed-spatial mark is not the literal normalized isotropic trace. The source-weighted retained exterior covariance, fixed physical separation and original inverse-5/2 target remain open. Do not optimize another strip exponent; use this as a control when searching for a genuinely Wilson-specific bound on the native signed observable. Maxwell, log-soft, extensive thermal, hidden-state, coherent-field, source normalization, rare relative-amplification and sign controls remain applicable. Neither the manuscript nor any release gate changes.

The [rational fixture](verify-calibrated-wilson-scalar-clock-response.mjs) independently reconstructs 49 fixed-label Bessel logarithms and nine exact virtual-channel coefficients. It reuses the checked Haar marginals and orbit geometry. This verifies coefficients, not the analytic remainder or independent referee review.
