# Local Wilson-source balance without inverting in the spectator sector

December 7 UTC · Track A C/D1. In the [bounded magnetic coupling model](2026-12-07-wilson-source-locality-through-bounded-magnetic-coupling.md), an active-only raw signed mark need not have an active-only exact Wilson balancing correction. We can nevertheless avoid solving a Poisson-type equation on the spectator by keeping an explicit, small multiplication error. The improvement is quantitative and applies at the unchanged original period; it does not control the remaining local endpoint operator.

## Active oscillation of the coupled Perron function

Use the previous notation \(T=e^{V/2}(Q\otimes B)e^{V/2}\), \(|V|\le\delta\), \(h>0\) its Perron function and \(P\) its vacuum Doob kernel. Assume the active \(Q\) is also positive semidefinite as an operator. If \(Q^\ell\ge c>0\) as a probability-relative kernel, write \(Q^\ell=c\Pi+(1-c)Q_1\) with \(\Pi\) the active Haar average (or use the specified active stationary measure). Let \(H=\sup_z \sup_x h(x,z)/\inf_x h(x,z)\), finite under the preceding compact buffer bounds. For each fixed \(w\), averaging \(h(y,w)\) against \(Q^\ell(x,dy)\) changes its oscillation by at most \(1-c\); its minimum is at least \(\inf_y h(y,w)\). Thus for two initial active coordinates with the *same* spectator,
\[
 \frac{(Q^\ell h(\cdot,w))(x)}{(Q^\ell h(\cdot,w))(x')}
 \le 1+(1-c)(H-1).
\]
The spectator integration with \(B^\ell(z,w)\) preserves the ratio. Compare \(T^\ell\) with its reference pointwise, then apply the positive eigenfunction equation, to get
\[
 H-1\le
 \frac{e^{2\delta\ell}-1}{1-(1-c)e^{2\delta\ell}},
 \qquad (1-c)e^{2\delta\ell}<1.
\]
This uses a fixed mixing buffer, not a buffer growing like \(\log(1/\delta)\) beyond the active mixing time. The spectator Perron profile and spectator gap are not bounded.

For the \(m\)-step Doob transition starting at \((x,z)\) and projected onto the terminal active coordinate \(y\), the density relative to \(Q^m(x,dy)\) lies between \((H e^{2m\delta})^{-1}\) and \(H e^{2m\delta}\). To see this, integrate \(T^m((x,z),(y,w))h(y,w)\) over \(w\), applying short-path comparison and the extrema of \(h(\cdot,w)\) at each \(w\); normalize the row. Set \(\eta=H e^{2m\delta}-1\), of order \(\delta(\ell+m)\) at fixed \(c\) when that product is small.

## Keep the exact split and pay only the imbalance

Let \(G(x,y)\) be a bounded symmetric active-endpoint mark of the coupled transfer. Define \(q_0=\int Q^mG\), \(g_0=(I+Q^m)^{-1}q_0\) on the active space alone, \(S(x,y)=G(x,y)-g_0(x)-g_0(y)\). By construction \(\int Q^m(x,dy)S(x,y)=0\). Finite \(L^p\) control of the inverse follows as in the original balance proof from \((I-Q^m)/2\) of \(L^2\) norm at most \(1/2\), \(L^\infty\) norm at most 1. In particular \(\|S\|_p\le [1+(1-2^{-2/p})^{-1}]\|G\|_p\), with norms in the active stationary pair. With \(q_P=\int P^m S\), define \(D_S=K_S-M_{q_P}\). In vacuum-conjugated coordinates the original mark is exactly
\[
 K_G=D_S+M_{q_P}+M_{g_0}P^m+P^mM_{g_0}.
\]
No exact spectator-dependent balancing function is needed, and none of these terms is deleted. The row correction obeys
\[
 |q_P(x,z)|\le\eta\int Q^m(x,dy)|S(x,y)|.
\]
By the two-return-buffer Gibbs bound, with \(K=(C/c)e^{2\delta\ell}\), this gives \(\mathbb E_{\pi_N}|q_P|^2\le K^2\eta^2\|S\|^2_{L^2(\nu)}\), where \(\nu\) is the active stationary pair and \(N-m\ge2\ell\). It also holds for higher finite powers by Jensen.

The [finite-moment calculation](2026-12-07-wilson-balanced-bridge-finite-moment-gain.md) applies to \(D_S\) even though \(S\) need not be balanced in \(P^m\): clip in its exact stationary Dirichlet form and apply the same adjacent-mark and conditional Jensen estimates to the tail \(D_T\). Thus for \(p>2\) and \(u=1-e^{-ma b}\), the squared original-period low-common-energy weight satisfies
\[
 \mathcal W_b(K_G-M_{g_0}P^m-P^mM_{g_0})
 \le e^{2ma b}\left[
 12 u^{2-4/p}\mathcal M_p(S)^{2/p}
 +2K^2\eta^2\|S\|_{L^2(\nu)}^2\right].
\]
The previous active projection comparison independently pays \(\mathcal M_p(S)\) from \(\nu\) (or the actual loop) at bounded \(\delta(\ell+m)\). This supplies a same-period signed bound with a separately charged *quadratic* leakage cost, no spectator mixing requirement, and controlled fourth moments for the active temporal action example. It does not give quadratic suppression in \(b\) or control a high-common-energy resonance.

## Coupling-induced leakage cannot simply be dropped

Take two reversible symmetric spins \(x,z\in\{-1,1\}\) with product kernels having nonconstant positive eigenvalues \(r,s\in(0,1)\), and \(V=\delta xz\). At \(m=1\) the real symmetric mark \(S(x,y)=xy-r\) is exactly balanced for the active reference. Differentiating the true transfer eigenfunction at \(\delta=0\) yields \(h'=d xz\), \(d=(1+rs)/(2(1-rs))\), by projecting \(T'_0\mathbf1\) on the \(xz\) eigenvector. In the normalized Doob row, the constant-in-row term cancels and the remaining first variation is \((1/2+d)yw\); averaging \(S(x,y)\) against this gives
\[
 \left.\partial_\delta q_P(x,z)\right|_0
 = \frac{s(1-r^2)}{1-rs}\,xz\ne0.
\]
This is an interacting finite comparator, not the native Wilson configuration. It rules out exact local balance and a generic second-order bound on the **amplitude** of the row error, even when \(S\) is perfectly balanced before coupling.

The interacting estimate is restricted to the stated compact tensor-reference geometry, local mark and controlled coupling. Native spatial-stress endpoint terms, the actual physically normalized complete signed source, and unsuppressed isotropic buffer cost remain decisive. A gapless comparator can satisfy the same local controls, and the high-common-energy rare-state obstruction is not removed. No invariant inverse moment, fixed physical stress estimate, mass gap, or manuscript change follows. Two iterations of the buffer approach have now exposed the unsubtracted endpoint/native-coupling barrier; next pivot to an actual signed endpoint low-energy test rather than refining buffer constants.

[Exact finite checks](verify-wilson-local-balance-without-spectator-poisson.mjs): 89,744 assertions on positive boundary iteration, signed row cancellation and its nonzero linear variation. Iterates check the inequalities independently of the analytic Perron limit.
