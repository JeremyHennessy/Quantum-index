# Anchored local Wilson cooling through almost the full dilute window

December 16 UTC · Track A D1 · base 3e0864f4129ad7434ddc37c8d53949f494bc1b9e. Actual compact ordered SU(2) Wilson Hamiltonian, fixed spatial mesh in the known strongly electric product phase. No thermodynamic-at-fixed-period, continuum or physical threshold claim.

**Result.** Write \(c_\pm=1\pm C_0g\) for the fixed-filter exact-dressing form comparison, \(\beta=c_- B\), and \(V\) for the number of spatial sites. For every fixed \(0<\lambda<6\) there is a \(g_\lambda>0\) such that the original dressed Gibbs probability \(p_9(g,B)=\langle1_{\{K_{B_R(x)}\ge9\}}\rangle_{G,B}\) satisfies
\[
 c_R e^{-9c_+B}\ \le\ p_9(g,B)\ \le\ C_{R,\lambda}e^{-9c_-B}
 \quad\text{whenever }0<g\le g_\lambda,\quad B\ge B_\lambda,\quad V\le e^{\lambda c_- B}.
\]
This extends the earlier actual comparison-rate bracket from \(\lambda=3\) to **every fixed \(\lambda<6\)** by charging the exact local observable before tracing the low physical bands. It does not prove the endpoint \(\lambda=6\) at a fixed nonzero coupling, nor the large-volume limit at a fixed thermal period.

## 1. The very same flow transports every complete fixed low band

Fix a half-integer \(M>9\), and then require \(2C_0gM\le1/8\). This order is essential: \(M\) is not arbitrarily large at a fixed \(g\). Use the same fixed filter supported inside \((-1/4,1/4)\) and the established full-link phase gap, and keep the same \(C_0\). In the Gauss sector the sorted true \(K-sW-E_s\) levels lie between \(c_-(s)\) and \(c_+(s)\) times their matched bare levels. The bare half-integer grid therefore separates each existing level \(k<M\) from the rest along \(0\le s\le g\): the worst upper-versus-lower interval difference between adjacent labels through \(M\) is
\[
 c_-(s)(k+\tfrac12)-c_+(s)k
 =\tfrac12-C_0s(2k+\tfrac12)\ \ge\ \tfrac38.
\]
For all energies above \(M\), the lower min–max envelope is monotone in the matched bare energy; no further high-energy separation assumption enters. Empty labels do not change the argument. The usual [spectral-flow construction](https://arxiv.org/abs/1102.0842) gives exact \(i/\omega\) on each off-band spectral difference. As in the [earlier first-band proof](2026-12-16-wilson-local-threshold-dilute.md), compare the Riesz derivative on the two sides of the band; both orders within a side vanish. The generator is gauge-covariant, so unrelated charged differences are irrelevant rather than excluded from the definition of the flow. Thus \(G=U_g^*(H_g-E_g)U_g\) preserves each complete bare eigenspace \(P_k(K)\), \(k<M\), and the residual sector \(Q_M=1_{\{K\ge M\}}\). No individual eigenvectors or spacings within a band are identified.

## 2. Put the local event inside the low-band trace

Let \(P=1_{\{K_{B_R(x)}\ge9\}}\), \(Z=\operatorname{Tr}_{\rm phys}e^{-BG}\). \(P\) commutes with all bare \(P_k(K)\) and with \(Q_M\). For an isolated band \(k<M\), \(e^{-BG}|_{P_k}\le e^{-\beta k}I\) on that band, by the individual spectral theorem rather than operator monotonicity of the exponential. Consequently
\[
 Z^{-1}\sum_{k<M}\operatorname{Tr}(P P_k e^{-BG})
 \ \le\ Z^{-1}\operatorname{Tr}(P e^{-\beta K})
 \ \le\ C_R e^{-9\beta}\exp(CVe^{-6\beta}).
\]
The last line uses \(Z\ge1\) and the [positive bare anchored polymer estimate](2026-12-16-wilson-local-active-threshold.md#3-bare-local-probability-has-endpoint-9-not-merely-6): only components meeting the fixed ball carry the nine-unit condition, and unmarked compatible components produce the displayed bare heat factor. There is no substitution of a local sub-box Gibbs law for the actual interacting one. This low-band argument does **not** first replace \(P\) with the global condition \(K\ge9\), which loses the original local pair counting.

## 3. Pay the entire untransported tail at its own volume-matched heat parameter

All higher labels and thermal energies remain in \(Q_M\). Using \(P\le K_{B_R}/9\), translation covariance, and \(G\ge c_-K\) gives
\[
 \frac{\operatorname{Tr}(P Q_M e^{-BG})}{Z}
 \le \frac{C_R}{VZ}\operatorname{Tr}(Q_M G e^{-BG})
 \le \frac{C_R}{V}\operatorname{Tr}_{K\ge M} e^{-(\beta-c_-)K}.
\]
For the last step \(x e^{-Bx}\le C e^{-(B-1)x}\) and min–max on the **sorted tail**, not an estimate discarding the subspace \(Q_M\). Take a separate bare trace parameter \(t=\max(t_*,\log V/6)\), where \(Z_K(t)\le\exp(C V e^{-6t})\le C\) by the known bare Gauss counting. Whenever \(t\le\beta-c_-\), shifting just the comparison trace parameter (not the original \(B\)) gives
\[
 \frac{\operatorname{Tr}(P Q_M e^{-BG})}{Z}
 \le \frac{C_R}{V} e^{-M(\beta-c_--t)}
 \le C_{R,M} e^{-M\beta} V^{M/6-1}.
\]
The last inequality also covers \(\log V/6<t_*\), by \(t\le t_*+\log V/6\). At \(V\le e^{\lambda\beta}\), the exponential rate is \(M-(M/6-1)\lambda=6+(1-\lambda/6)(M-6)\). Choose \(M\) so that \((1-\lambda/6)(M-6)\ge3\); choose \(g_\lambda\) next and \(B_\lambda\) large enough for \(t\le\beta-c_-\). The low-band heat factor is uniformly bounded in exactly this regime. The old hexagon lower \(c_R e^{-9c_+B}\) holds because \(Ve^{-6\beta}\le1\) and that exact transported band has the trial vector supported inside the marked ball.

For example, \(M=24\) reaches \(\lambda=5\), \(M=42\) reaches \(5.5\), and \(M=186\) reaches \(5.9\). At \(\lambda=6\) this calculation only gives tail rate 6, regardless of any fixed \(M\); increasing the transported band count alone cannot reach that boundary at fixed \(g\). Do not infer small global heat trace in the thermodynamic limit.

## 4. Scope and decisive next step

This strengthens the **actual dressed local occupation** input to \(C_R[g^2p_9(g,B)+g^4e^{-6c_-B}]\) over a larger volume range. The \(g^4\) remainder and moving-source calibration are unchanged, and no uniform bound on genuine arbitrarily small transfer differences or inverse-5/2 moment follows. There is no conflict with the earlier [nonlocal Gibbs-selection comparator](2026-12-16-wilson-local-threshold-volume-control.md), whose enhancement is at thermodynamic volume first, or with the [native quartic vacuum floor](2026-12-16-wilson-bare-threshold-virtual-floor.md), since this event is in the exactly dressed frame. The previously established strong-electric vacuum gap is still an input; Maxwell and gapless controls are not assumed to admit it.

A next valid advance must **localize the high thermal tail**, not simply increase \(M\) or assume a globally dilute phase. In particular it must distinguish several genuinely nearby components from arbitrarily many remote spectators around a single marker at fixed \(B\). Track B readiness unchanged.

[Independent fixture](verify-wilson-nearfull-dilute-window-2026-12-16.mjs) checks exact half-integer interval margins, sharp comparison exponents, and the tail cost using polynomial multinomial controls. It is not external review or new lattice spectral data.
