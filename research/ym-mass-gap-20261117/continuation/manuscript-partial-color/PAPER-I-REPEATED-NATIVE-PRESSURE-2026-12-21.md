# Paper I: isolate the repeated native midpoint pressure needed by Theorem 2

December 21 UTC · Track B1 · additive attribution and independent algebraic scope check. The frozen manuscript and readiness B are not changed. This note identifies one quantitative native hypothesis to compare with the literature, not a new mass-gap result.

## One pressure input, three consequences

Use the actual polar midpoint \(A=RR^*/\Lambda\) of frozen [Theorem 2 and Appendix A](MANUSCRIPT.md), acting in the physical invariant space, and \(Z_N=\operatorname{Tr} A^N\). At each fixed finite spatial regulator \(A\) is compact positive with norm one. For an orthogonal projection \(E\) define the repeated cost
\[
 q_N(E)=\left({\operatorname{Tr}[(EAE)^N]\over Z_N}\right)^{1/N}.
\]
The numerator is an actual all-seam repeated trace, not the probability of one mark under the original period. With \(D=1_{\{\beta\sum_{\rm exposed}h_p>K m\}}\), the original nonnegative midpoint kernel also identifies it with the unedited path integral with that same bad-action event imposed at **every** midpoint. The one-step matrix \(R^* D R/\Lambda\), \(A^{1/2}D A^{1/2}\) and \(DAD\) agree in their nonzero spectra, by polar correspondence and the two Gram operators of \(D A^{1/2}\). The same operator statement holds for the actual partial-color \(P\), although its raw kernel need not give a classical event interpretation.

Let \(\epsilon=\|P(I-D)\|\), the deterministic Haar cap. Exact Schatten Hölder and the ideal property imply
\[
 q_N(P)^{1/2}={\|P A^{1/2}\|_{2N}\over Z_N^{1/(2N)}}
       \le\epsilon+q_N(D)^{1/2},\qquad
 \frac{\|P A^\ell\|_{N/\ell}}{Z_N^{\ell/N}}\le q_N(P)^{1/2},
 \quad \tfrac12\le\ell\le N .
\]
For the first inequality split \(P A^{1/2}=P(I-D)A^{1/2}+PD A^{1/2}\); for the second factor \(A^{\ell-1/2}\) on the right, using the endpoint identity if \(\ell=1/2\). Conversely \(q_N(P)\le\|PA\|_N/Z_N^{1/N}\) by right multiplication by \(P\). Thus for the permitted integer allocations, all blank norms and the positive authentic one-step defect are equivalent in exponential smallness, with at most a square-root cost. This is a consequence of standard ideal arithmetic, not a separate spectral novelty claim. The signed periodic telescope still requires the original full-window, even cycle and clearance assumptions; nothing about arbitrary unbounded signs is added.

For fixed \(\beta\), box and projector and a sequence of arbitrarily large compatible periods, the power-mean limit gives \(\lim_N q_N(E)=\|EAE\|\); the denominator root tends to \(\|A\|=1\). For example \(\|A\|\le Z_N^{1/N}\le \|A\|^{1-N_0/N}Z_{N_0}^{1/N}\) for available finite \(Z_{N_0}\). Therefore the same uniform repeated estimate on \(D\), with the same constants along this sequence, also yields the true zero-temperature band input:
\[
 \|P\Pi_u\|\le \epsilon+ e^{u/2}\lim_N q_N(D)^{1/2}.
\]
Indeed \(D\Pi_u=D A^{1/2}A^{-1/2}\Pi_u\), and inversion is used only on the original positive band. In Theorem 2 the condition \(\log(2+\beta)/N\le B_0\) admits arbitrarily large compatible \(N\) at a fixed regulator and fixed geometry, so the repeated estimate suffices as a *single* interacting input for both routes. This is not a joint-limit result. A proof only at a single fixed physical period across regulators does not justify dropping \(Z_N^{1/N}\) or treating \(N\) as arbitrarily large at fixed regulator. Keep the independently established norm estimate in the frozen text; this is a dependency reduction, not a replacement of its proof by an unverified limit.

## Exact comparison with single-seam occupation

[Draper–Gupta, §3.2 equations (42), (47)–(48) and §3.3 equations (53)–(54)](https://arxiv.org/html/2610.23681v1#S3) use a literal operator occupation in the temporal trace at the split magnetic site, normalized by the intact \(Z\). Their original analysis uses proper site-singlet information and the physical gauge sector. For this comparison grant a stronger input than slot matching: pretend the projector were already at the identical native kinetic midpoint, and suppose all single-insertion ratios \(p_N(E)=\operatorname{Tr}(E A^N)/Z_N\) are known exactly. Trace compression Jensen (see [Hansen–Pedersen, trace form](https://arxiv.org/abs/math/0204049)) yields only \(q_N(E)\le p_N(E)^{1/N}\). Here a direct proof takes an eigenbasis of \(EAE\) in the projected range and applies scalar spectral Jensen to each vector, summing the inequalities. In particular a rare single midpoint of order \(e^{-c m}\) does not pay a repeated pressure of order \(e^{-c m}\) at large \(N\); the Jensen route would need order \(e^{-c m N}\).

The loss is not a proof artifact. Let \(0<a,d<1\), \(A_0=\operatorname{diag}(1,1,a,a)\), and on its four coordinates let \(P_0\) project onto \((e_1+e_3)/\sqrt2,(e_2+e_4)/\sqrt2\), while \(P_1\) projects onto \((e_1+e_2)/\sqrt2,(e_3+e_4)/\sqrt2\). Both have diagonal \(1/2\), equal rank, and the compressions have spectra \(\{(1+a)/2,(1+a)/2\}\) and \(\{1,a\}\), respectively. On the larger space take \(A=1\oplus dA_0^{\otimes m}\) and \(E_i=0\oplus P_i^{\otimes m}\). There is a **unique unchanged vacuum with a uniform gap** \(-\log d\). Both projectors have exactly the same \(p_N\) at *every* period:
\[
 Z_N=1+d^N[2(1+a^N)]^m,\qquad p_N(E_0)=p_N(E_1)=d^N(1+a^N)^m/Z_N\le2^{-m}.
\]
Yet at fixed \(m\), the repeated costs tend as \(N\to\infty\) to \(d[(1+a)/2]^m\) and \(d\), respectively. The second saturates the Jensen bound at every \(N\) and retains unit overlap with at least one original excited state at eigenvalue \(d\), whereas the first repeatedly suppresses. The model tests implication, not Wilson-specific geometry or the claims of the cited authors. The earlier [signed-word fixture](PAPER-I-NATIVE-MIDPOINT-PRIORITY-MAP-2026-12-21.md) tests different information (the missing mixed source sign after even stronger separate word data); the two cases should not be conflated.

## Attribution judgment

Ordinary transfer positivity, trace Jensen, Hölder, compression and band projection are established mathematics. Given the deterministic Haar cap, this audit reduces the distinct actual isotropic Wilson content to **one repeated native bad-action pressure bound, uniform over the original compatible periods**, at the exposed proper-subset midpoint. It is not supplied by the cited split-site occupation results even after granting the correct slot and exact entire one-seam sequence. This supports the prior classification of a nontrivial extension against the compared statements, not independent priority or submission readiness. The next decisive B1 comparison is with a primary interacting chessboard theorem that keeps that very midpoint action on each period, not another one-seam projector model. No Track A spectral obligation is claimed paid.

[Exact replay](verify-paper-i-repeated-native-pressure-2026-12-21.mjs) checks 187,742 rational/integer statements, including the positive gapped tensor discriminator and two distinct repeated traces. Analytical inequalities and limits above are separate from the fixtures. Internal review only.
