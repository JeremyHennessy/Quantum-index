# The full dilute boundary with a factorial spectator budget

December 16 UTC · Track A D1 · base 322b096051d25c5ad4ed1702aaf33498bfb44543. Actual compact ordered SU(2) Wilson Hamiltonian at fixed spatial regulator, under the known strongly electric product-phase hypotheses. This does not reach fixed positive coupling at the dilution endpoint, the thermodynamic limit at fixed period, or the continuum.

**Result.** Use the same dressing and form constants \(c_\pm=1\pm C_0g\), \(\beta=c_-B\), and \(P=1_{\{K_{B_R(x)}\ge9\}}\). Given fixed \(\epsilon>0\), for sufficiently large \(\beta\) let \(M\) be the smallest half-integer at least \((18+\epsilon)\beta/\log\beta\). If
\[
 V e^{-6\beta}\le1,\qquad 2C_0 gM\le1/8,
\]
then \(c_R e^{-9c_+B}\le\langle P\rangle_{G,B}\le C_{R,\epsilon}e^{-9\beta}\), uniformly in the even tori. In particular \(gB\) may grow on a small \(O(\log B)\) scale. The earlier [near-full dilute theorem](2026-12-16-wilson-nearfull-dilute-window.md) reached each fixed exponent below 6; this reaches the endpoint through a new factorial partition tail at a coupled \(g\)-scale. It does not alter the existing \(g^4\) source-remainder cost or give a fixed-period infrared bound.

## 1. Retain the known anchored band contribution

For each \(g,B\) in the displayed range the **fixed-filter** transport proof applies to all complete Gauss bands \(k<M\), with the same gap margin at least \(3/8\) and the same form constant. Although \(M\) can now depend on \(\beta\), this is an exact algebraic projection identity for each value, not an asymptotic approximation whose constant may deteriorate with \(M\). Summing the marked band traces against the positive bare heat trace gives \(C_R e^{-9\beta}\exp(CVe^{-6\beta})\) with no \(M\)-dependent prefactor. The lower bound still comes from the exactly transported local hexagon in the 9 band. These steps are unchanged; the new estimate below concerns the full untransported high spectrum.

## 2. Factorial tail without discarding or rescaling the physical thermal trace

The translated event inequality and sorted min–max comparison from the preceding theorem imply
\[
 p_{\rm high}
 \ \le\ \frac{C_R}{V}\operatorname{Tr}_{K\ge M} e^{-(\beta-c_-)K}
 \ \le\ \frac{C_R}{V} e^{-M(\beta-c_- -t)}\exp(C V e^{-6t})
 \quad (t_*\le t\le\beta-c_-).
\]
Here \(t\) is only a positive bare comparison parameter; the Gibbs source still uses the original \(B\). The usual hard-core bare trace estimate follows from positive Gauss components with minimum cost 6, summing their compatible collections by the unrestricted exponential. This is a classical gas majorant, not a contour expansion for the full interacting law; compare the general pressure bookkeeping of [Ueltschi](https://arxiv.org/abs/math-ph/0304003).

Put \(x=V e^{-6\beta}\le1\). If \(V\ge M e^{6t_*}\), take \(t=(\log V-\log M)/6\); then \(V e^{-6t}=M\). This is valid for large \(M\) because \(\beta-t=(\log(M/x))/6\ge(\log M)/6\) and \(0<c_-\le1\). The exact debit becomes
\[
 p_{\rm high}\le C_R e^{-6\beta} x^{M/6-1}
 \exp[-(M/6)\log M+C' M]
 \le C_R e^{-6\beta}\exp[-(M/6)\log M+C'M].
 \tag{1}
\]
This is the factorial cost of an atypically large total spectator cloud. The \(+C'M\) term is retained. If \(V<M e^{6t_*}\) instead, use \(t=t_*\). Then \(V e^{-6t_*}<M\) and \(1/V\le1\), giving \(p_{\rm high}\le C_R\exp[-M\beta+C''M]\) with a fixed \(C''\). This is already below \(C_R e^{-9\beta}\) for sufficiently large \(\beta\) along the selected \(M\) scale.

Since \((M/6)\log M/\beta\to 3+\epsilon/6\) and \(M/\beta\to0\), (1) is at most \(C_R e^{-9\beta}\) for sufficiently large \(\beta\). This proves the original-period local threshold at the full dilute boundary **under the explicit coupling restriction**. It is not valid to send \(\beta\to\infty\) through this family with \(g\) held fixed.

## 3. A matching spectator check for the global-energy method, not the true local event

To check that the apparent \((M/6)\log M\) price is substantive, use an auxiliary **gapped independent array** with one vacuum and one 6-unit occupied label per tile. The labels can be represented by actual closed fundamental squares on disjoint fixed tiles in the Gauss Hilbert space; the auxiliary trace is only over their tensor product, not the Wilson trace. Take \(V=N\ell^3\), \(\beta=(\log V)/6\), and \(p=e^{-6\beta}/(1+e^{-6\beta})=1/(V+1)\). The number \(X\) of occupied tiles is binomial with \(Np\to\ell^{-3}\); \(\beta\) is exact for each \(V\). For \(k=\lceil M/6\rceil\to\infty\) with \(k^2/N\to0\), the \(X=k\) term yields
\[
 V^{-1}\mathbb E[6X\,1_{\{6X\ge M\}}]
 \ \ge\ e^{-6\beta}\exp[-(M/6)\log M-O(M)].
\]
Indeed \(\binom Nk=N^k\prod_{j<k}(1-j/N)/k!\) with product \(1+o(1)\); \((1-p)^{N-k}\) is bounded below, and Stirling gives the exponent. The extra factor \(6k\) only helps. At fixed finite \(M\) the same expression is bounded below by a positive constant times \(e^{-6\beta}\). The auxiliary array's genuine local threshold does **not** have that floor: two specific occupied tiles cost \(O(e^{-12\beta})\), and spectators elsewhere cannot fill this requirement. Thus even in a simple massive system the step replacing the local high event by total thermal energy divided by \(V\) cannot prove a nine-unit endpoint at a fixed transported cutoff. This distinguishes a loss in the proof from any claim about intrinsic Wilson failure.

## 4. Consequence for the next investigation

The factorial budget does useful work in one boundary regime and pins down why increasing a fixed cutoff cannot solve the fixed-coupling problem. Do not pursue more global cutoff variants. A distinct mechanism must keep the local projection inside the untransported Gibbs trace, for example an anchored interacting contour removal or a local operator comparison that remains valid in the presence of remote spectators. The native undressed quartic vacuum floor and the nonlocal enhancement comparator still apply as scoped. No physical curvature normalization, signed spectral inverse-5/2 moment, dense state coverage or common mass gap has been paid. Manuscript readiness remains B.

[Independent fixture](verify-wilson-factorial-spectator-tail-2026-12-16.mjs) checks exact small-cell heat tails, two parameter branches, and binomial single-term convergence. It is a control for arithmetic and the proposed mechanism, not external review or simulated Wilson evidence.
