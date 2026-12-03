# A volume-uniform neutral source floor for the actual temporal action

**2026-12-02 | Research only | SU(2), actual isotropic Wilson stationary transfer.** Parent e12ea18fdaf0e133b9e1d0081a4ed4418c702fee. This sharpens the [qualitative contact obstruction](2026-12-02-actual-temporal-action-not-contact.md). The observable is one actual temporal-face energy \(\beta h\), not the native normalized scalar trace.

Take an edge with a simple incident spatial plaquette on the ordinary finite periodic spatial lattice. Use the preceding notation \(K,\Omega,U,\xi\), \(A=UKU^*=C^{1/2}M^2 C^{1/2}/\Lambda\), \(q=QJ\Omega\), \(D=d_{n_e}\), \(w=(D-\langle D\rangle_\xi)\xi\). At all sufficiently large \(\beta\) there are absolute, volume-independent constants \(c,C>0\) such that
\[
 c\ \le\ \|K^{-1/2}q\|^2=\|w\|^2\ \le\ C,\qquad
 \|q\|^2=\langle w,Aw\rangle\ \ge\ c\,e^{-8\beta}.
\]
For \(\ell\) full steps between reflected insertions, the connected covariance is at least \(c_1^{\ell+1}e^{-8\beta(\ell+1)}\) with \(c_1>0\) absolute. The estimate is volume uniform at fixed lattice lag only.

## Actual midpoint inputs and spectral anti-concentration

The true stationary midpoint vector is the limit of the same-period positive midpoint law on a fixed finite spatial graph as the period tends to infinity. This uses only compactness, strict unique Perron and trace-class powers, not any uniform approach to the vacuum. The [true midpoint action cap](2026-12-02-actual-midpoint-subthermal-electric-occupation.md) and [high-electric projector cap](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), applied to the unmarked periodic law before taking that limit, give
\[
 \|1_{\{\beta h_p>K_0\}}\xi\| \le C e^{-cK_0},\qquad
 \langle\xi,e^{c S(n_e)}\xi\rangle\le C,\quad
 S(n)=n(n+2)/(\beta+n+1).
\]
In the second display the exponential is the Peter–Weyl multiplier \(e^{cS(n_e)}\); it is not a field event. The one-link positive form comparison in the cited note works for any positive threshold and gives the exponential moment by integration with smaller exponent. Constants remain uniform after the stationary limit. For \(\beta\ge L^2\), this bounds \(\|1_{\{n_e>L\sqrt\beta\}}\xi\|\) by \(C e^{-cL^2}\). The simple face \(p\) contains the edge once; for fixed remaining links its cap has conditional Haar volume at most \(C(K_0/\beta)^{3/2}\).

Write \(r_\nu=I_{\nu+1}/I_\nu\), \(d_n=\sum_{\nu=1}^n\beta r'_\nu/r_\nu\). The previous logarithmic slope bound gives
\[
 d_{n+1}-d_n\ge (2n+3)/(2\beta+2n+3).
\]
For \(n\le L\sqrt\beta\) the increment is at least \((n+1)/(C_L\beta)\). Thus any interval of width \(2\epsilon\) of the symbol covers at most \(C_L(\sqrt{\epsilon\beta}+1)\) such degrees. Let \(P_{I,L}\) be this degree projector on the edge. The conditional Haar reproducing diagonal is \(\sum_{n\in I_L}(n+1)^2\le C_L\beta(\sqrt{\epsilon\beta}+1)\). The squared norm of \(P_{I,L}\) times the face cap is bounded by this diagonal times the cap volume, hence by \(C_{K_0,L}(\sqrt\epsilon+\beta^{-1/2})\). This is the deterministic Haar estimate on a fiber; it does not replace the Wilson marginal by Haar.

Choose \(K_0,L\) so the two actual tail norms are less than \(1/8\), then \(\epsilon>0\) fixed sufficiently small and \(\beta\) large so the deterministic norm is less than \(1/8\). For **any** center \(u\), \(P_{I,L}\xi\) with \(I=[u-\epsilon,u+\epsilon]\) has norm at most \(1/4\). Together with the high tail, a fixed positive fraction of the actual squared norm of \(\xi\) lies in \(n\le L\sqrt\beta,\ |d_n-u|\ge\epsilon\). For \(u=\langle D\rangle_\xi\) this yields \(\|P_Nw\|^2\ge c\), \(N=\lfloor L\sqrt\beta\rfloor\). The projection now excludes *all* narrow bands of the electric score and not only the low degrees.

## No polynomial loss from the electric multiplier

Here is a direct uniform upper \(d_n\le C S(n)\). For integer \(\nu\ge1\), \(r_\nu\) is the mean of \(x\) in density proportional to \(e^{\beta x}(1-x^2)^{\nu-1/2}\), \(r_\nu'\) its variance. For \(\nu\le\beta/3\), with \(\alpha=\nu+1/2\), \(y=1-x\) has a gamma \(\Gamma(\alpha,\mathrm{rate}\ \beta)\) density reweighted by the decreasing factor \((2-y)^{\alpha-1}1_{y<2}\). Oppositely monotone covariance bounds \(E y^2\le\alpha(\alpha+1)/\beta^2\), and similarly \(E y\le\alpha/\beta\); thus \(r_\nu\ge1/2\) for large \(\beta\). The one-dimensional [Brascamp–Lieb variance inequality](https://www.sciencedirect.com/science/article/pii/0022123676900045), applied to the strictly convex negative log density (or on compact subintervals followed by a limit), gives
\[
 r_\nu' \le E\!\left[\frac{(1-x^2)^2}{(2\nu-1)(1+x^2)}\right]
 \le \frac{4\alpha(\alpha+1)}{(2\nu-1)\beta^2}.
\]
Therefore \(\beta r_\nu'/r_\nu\le C(\nu+1)/\beta\) in this range. Also \(r_{\nu+1}<r_\nu\) by their ratio Riccati equations: near zero the ordering follows from the slopes, and at a first intersection the higher-order ratio has the smaller derivative. The Bessel derivative recurrence gives \(r'_\nu/r_\nu=1/\beta+r_{\nu+1}-r_\nu\), so the dimensionless increment is at most one at every degree. Summing gives \(d_n\le C n(n+2)/\beta\) if \(n\le\beta/3\); above that use \(d_n\le n\le C S(n)\). The midpoint exponential cap therefore bounds \(\|D\xi\|\), \(|\langle D\rangle_\xi|\) and \(\|w\|\) uniformly, and the deterministic norm of the centered \(D\) on \(n\le N\) by \(C_L\). The estimates use the standard one-link [Bessel integral](https://dlmf.nist.gov/10.32) and elementary density comparison, not any interacting independence.

## Local magnetic inverse comparison

Define \(A_0\) by removing only the spatial plaquette price factors incident to the selected edge from \(M^2\) in \(A\), keeping the **original** normalization \(\Lambda\). This operator is not substituted into a correlation. At most four plaquettes are removed; each price lies in \([0,2]\), so \(e^{-8\beta} A_0\le A\le A_0\) in form, and \(A_0\) commutes with \(D\) and the edge projections. These facts follow from multiplication order before the same kinetic sandwich. On the invariant subspace \(A,A_0\) are positive injective. By inverse-form order (the resolvent inequality at positive regularizer and monotone convergence), \(\|A_0^{-1/2}\xi\|^2\le\|A^{-1/2}\xi\|^2=1\), since \(A\xi=\xi\). Thus \(w_N=P_Nw\) belongs to the inverse domain and
\[
 \|A^{-1/2}w_N\|^2\le e^{8\beta}\|A_0^{-1/2}w_N\|^2\le C_L e^{8\beta}.
\]
Dual Cauchy–Schwarz bounds \(\langle w,Aw\rangle\ge\|w_N\|^4/\|A^{-1/2}w_N\|^2\), giving the one-step claim. Jensen for \(w\)'s spectral probability measure normalized by \(\|w\|^2\) gives the longer-lag statement. Both the reverse comparison and the spectral domain are needed; neither follows from a pointwise ordering of signed marks.

## What remains open

This quantifies genuine magnetic regeneration of a physical, vacuum-orthogonal electric source: its inverse-transfer norm stays of order one and its separated signal cannot identically vanish, even with arbitrarily many spatial links. The removal of one local magnetic neighborhood is only an inverse comparison for the test vector; all covariance is for the original interacting transfer. The penalty is still exponential in \(\beta\) per lattice delay in the conservative bound. In particular it is not a useful floor at fixed physical delay, and says nothing about mass below any fixed physical energy or cancellation in a signed complete trace. Maxwell can also have a non-contact electric action, and neither full-volume precision nor log-soft gaplessness, rare-event amplification, or hidden states are ruled out. This closes the **quantified contact-obstruction test**, not C or D1. Next change mechanism from raw contact/thermal comparisons to the actual signed scalar and physical low transfer; refining this static floor alone will not decide the missing moment.

Independent internal review checked spectral-cap input, the Haar multiplicity bound and inverse-domain ordering. [2,982 arithmetic checks](2026-12-02-verify-temporal-source-floor.mjs) exercise the Bessel symbol and window counts; these are not simulations of Wilson decay.
