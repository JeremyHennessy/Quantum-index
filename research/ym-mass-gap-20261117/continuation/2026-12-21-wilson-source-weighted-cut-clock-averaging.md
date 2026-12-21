# Source-weighted averaging of the original Wilson cut clock without a raw area cost

December 21 UTC · Track A A1/A3/C/D1. Actual compact continuous-time Wilson Hamiltonian, original Gauss Gibbs period, both Gibbs copies retained. The result controls a **readout error at fixed physical resolution**, not the size of the underlying interacting stress signal.

## 1. Keep the complete mark and average only the auxiliary clock

Use \(H,\rho_B,H_R,J_0\) from the [fixed physical block](2026-12-21-wilson-full-stress-fixed-block-purified-readout.md). Removing only the crossing magnetic terms defines \(H_R\) while leaving the original square root \(A=\sqrt{\rho_B}\) unchanged. All operators and source factors here use the two-copy midpoint norm \(\|X\|_{B,2}=\|\rho_B^{1/4}X\rho_B^{1/4}\|_2\). Let \(G_H=\int k_\eta(t)\tau^H_t(J_0)\,dt\) and \(G_R=\int k_\eta(t)\tau^R_t(J_0)\,dt\) be the original [two-leg filter](2026-12-21-wilson-positive-two-leg-block-stress.md), choosing the harmless constant phase making the output Hermitian. The kernel has time support \(|t|\le T_\eta=1/(4\eta)\) and \(L^1\)-norm at most \(4m\). The already proved true Wilson difference bound at time horizon \(D\) is denoted \(D_R(D)\), in the *same original state* and on the complete unbounded-electric plus magnetic mark \(J_0\). The framework of finite-time quasi-local comparison is prior; see [Nachtergaele–Sims–Young §§3 and 5](https://arxiv.org/abs/1810.02428).

Let \(\lambda_U\) be the convolution of the uniform probability on \([-U/2,U/2]\) with itself. Define the density on the doubled link space
\[
 \Omega_{R,U}=\int e^{-is\mathcal L_R}|A\rangle\rangle\langle\langle A|e^{is\mathcal L_R}\,\lambda_U(ds),
 \qquad\mathcal L_R=H_R\otimes I-I\otimes\overline{H_R}.
\]
This is a mixture of original-state vectors, **not** a block Gibbs state. Its local test on \(G_R\otimes \overline{G_R}\) gives
\[
 P_{R,U}=\int\|\tau_s^R(G_R)\|_{B,2}^2\,\lambda_U(ds)\ \ge0 .
\]
Interpret the equality using the original midpoint forms; the full filtered mark is generally not bounded. The latest local fourth-moment and difference bounds at horizon \(U+T_\eta\) give finiteness of the indicated integral. Cut-sector or exterior-mean cross terms were not discarded. The product probe acts only inside the selected block in both copies. This also gives polarized cross readouts for two stencils if both lie sufficiently deep inside the block.

## 2. Quantitative Wilson comparison and what is averaged out

For all \(|s|\le U\),
\[
 \|\tau_s^R(G_R)-\tau_s^H(G_H)\|_{B,2}
 \le \int |k_\eta(t)|D_R(U+T_\eta)\,dt\le 4mD_R(U+T_\eta).
\]
The group property is used *inside* each evolution before comparison, so no invariance of the midpoint norm under cut evolution is assumed. The uncut term has original stationary norm \(\sqrt{M_\eta}\). By reverse triangle in \(L^2(\lambda_U;\mathrm{HS})\),
\[
 |\sqrt{P_{R,U}}-\sqrt{M_\eta}|\le 4m D_R(U+T_\eta).
\]
This is a readout estimate independent of any norm or boundary-area estimate for \([\mathcal L_R,|A\rangle\rangle\langle\langle A|]\). The polynomial boundary-size factor already in \(D_R\) carries the exterior-cone exponential. Polarization uses the same \(L^2\) comparison, or bounded product difference with the uncut midpoint norms; it does not claim positivity of cross terms.

In the auxiliary clock spectral representation a pair of mismatch values \(\xi,\xi'\) is multiplied by
\[
 \widehat{\lambda_U}(\xi-\xi')=\operatorname{sinc}^2(U(\xi-\xi')/2).
\]
This is an exact pointwise multiplier (not an automatic trace-norm bound for sharp off-diagonal bands). It suppresses widely spaced **differences of cut mismatches** while retaining equal and near-equal groups and both legs' common energies. It also does not project away large *common* mismatch. At the original physical resolution \(\eta=\ell\epsilon\), take \(U=u/\ell\) and \(R=\lceil R_{\rm phys}/\ell\rceil\) with \(\mu R_{\rm phys}>v(u+1/(4\epsilon))\) by a fixed margin. The original finite-time force-cone bound already gives an exponentially small source error along the logarithmic path at that radius, even after fixed powers of mesh in source normalization. For spacing \(\xi-\xi'=\ell\zeta\) the multiplier is at most \(\min(1,4/(u\zeta)^2)\). To suppress arbitrarily small physical \(|\zeta|\) via \(U\) alone requires larger physical blocks; one cannot send \(U\to\infty\) in this comparison at fixed radius. The original KMS ratio and high-*difference* tail of the earlier positive two-leg estimate can use \(P_{R,U}\) in place of \(P_{\eta,R}\) with this new error. No unmarked density distance, temperature change, or removal of high common thermal energies is needed.

## 3. Exact pinching would lose a finite source signal

Take a strictly positive four-state square root
\[
 A=\frac{(I+\tfrac12 X)\otimes\operatorname{diag}(2,1)}{\sqrt{25/2}},
 \quad H_R=\delta |1\rangle\langle1|\otimes I+I\otimes |1\rangle\langle1|,
 \quad G=|+\rangle\langle+|\otimes X,\qquad 0<\delta<1/2 .
\]
The state \(A^2\) is normalized and can be viewed as the Gibbs state of \(H=-\log A^2\) at period one. This is an original-state comparator, not a Wilson model. In particular \(H\) has a unique ground state and positive gap independent of \(\delta\). \(G\) is a legitimate cut filter output: on its matrix elements the frequencies are \(1,1\pm\delta\) in magnitude, so choose the resolution to keep the filter nonzero there and divide the corresponding input entries by the nonzero multipliers, with the adjoint convention of the filter. Its original canonical readout after auxiliary time shift equals
\[
 q(s)=\frac8{25}(1+\tfrac12\cos(\delta s))^2,\qquad
 \|[H_R,A]\|_2^2=\delta^2/5 .
\]
Thus \(q(0)=18/25\) and the infinite-time pinched value is \(9/25\) for every \(\delta>0\), despite a mismatch norm tending to zero. For finite \(U\), the exact shift in the average is given by the two multipliers at \(\delta,2\delta\); it vanishes as \(U\delta\to0\). Small ordinary cut-clock mismatch, even in a uniformly gapped original comparator, is insufficient to justify exact pinching for source readouts. This explicitly separates the new finite-resolution same-state comparison from a false stationary-block replacement.

**Decision:** finite-resolution averaging is permitted for a chosen banding of the actual connected two-leg source, but does not bound what survives within a near-matched band. The original inside-cone neutral field, physical inverse-\(5/2\) moment and dense mass gap remain open. Do not iterate averaging or sharpen a bare boundary-area bound to claim an infrared gain. Both Maxwell and the gapped thermal soft-line controls still apply.

[Replay](verify-wilson-source-weighted-cut-clock-averaging-2026-12-21.mjs): 38,802 exact matrix and trigonometric-rational assertions on the stationary countercheck, including the two limiting values. The Wilson estimate is the analytic original-state comparison described above; no external referee or proof of mass generation.
