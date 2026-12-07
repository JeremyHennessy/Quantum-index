# Original-period local bridge comparison through bounded magnetic coupling

December 7 UTC · Track A C/D1. The [kinetic-factor comparison](2026-12-07-wilson-bridge-local-return-and-rare-state.md) required independent spectators. A comparison survives genuine coupling, provided its oscillation over a local mixing buffer is paid. The spectator need not mix, have a small heat trace, or be finite-dimensional in the estimate. This compares moments of **active-endpoint marks**, not arbitrary residuals depending on spectator endpoints.

## Two local buffers; estimates independent of the spectator

Let \(Q\) be a symmetric Markov kernel relative to a probability measure on the active variables \(x\), and let \(B\) be a symmetric positive-kernel transfer on spectator variables \(z\). At finite regulator take the strictly positive transfer
\[
T=e^{V/2}(Q\otimes B)e^{V/2}, \qquad |V(x,z)|\le\delta,
\]
after subtracting a global constant from \(V\). Assume the ordinary trace and the positive Perron eigenfunction \(h\) exist. They do for the finite compact strictly positive continuous examples here. For every integer \(j\ge1\) the pointwise path comparison is \(e^{-j\delta}(Q^j\otimes B^j)\le T^j\le e^{j\delta}(Q^j\otimes B^j)\); this is kernel order, not operator order. Suppose \(0<c\le Q^\ell(x,y)\le C\). Put \(\alpha=ce^{-\ell\delta}\), \(\omega=Ce^{\ell\delta}\), \(K=\omega/\alpha\).

For \(j\ge2\ell\), split \(T^j=T^\ell T^{j-2\ell}T^\ell\) and bound only the two outside pieces. There exists \(J_j(z,w)>0\) independent of \(x,y\) such that
\[
\alpha^2 J_j(z,w)\le T^j((x,z),(y,w))\le\omega^2 J_j(z,w).
\]
Specifically replace each outside piece by the kernel constant in the active variables times \(B^\ell\), and integrate the middle transfer unchanged. This includes an identity middle piece at equality. Separately, the one-buffer eigenfunction equation \(T^\ell h=\lambda^\ell h\) gives \(\sup_y h(y,w)/\inf_y h(y,w)\le K\) at each \(w\). The overall profile of \(h\) in \(w\) is entirely uncontrolled and unnecessary.

Consider the actual loop of period \(N\) with an \(m\)-step marked bridge and \(L=N-m\ge2\ell\). Let \(\nu(dx,dy)=\pi_Q(dx)Q^m(x,dy)\) and project the actual loop law and the original Gibbs/vacuum-transition hybrid law onto the active pair. For the actual loop, condition on \(z,w\) at both ends. Its active pair density is proportional to \(T^m((x,z),(y,w))T^L((y,w),(x,z))\). The short-path and two-buffer bounds sandwich the normalized density relative to \(\nu\) between \(K^{-2}e^{-2m\delta}\) and \(K^2e^{2m\delta}\). Integrating over \(z,w\) preserves these bounds without comparing that marginal to any vacuum law.

For the hybrid, conditional on initial spectator \(z\), the active first vertex has density proportional to \(T^N((x,z),(x,z))\), between \(K^{-2}\) and \(K^2\) relative to \(\pi_Q\). Given \(x,z\), the density of the second active vertex is proportional to \(\int T^m((x,z),(y,w))h(y,w)dw\); the Doob first-vertex factor cancels in normalization. Bound the short transfer and enclose \(h(y,w)\) between its extrema over \(y\) at the **same \(w\)**. Comparing the normalized density to \(Q^m(x,dy)\) costs at most \(Ke^{2m\delta}\) in either direction. Consequently for every nonnegative active-endpoint function \(F\),
\[
 (K^5 e^{4m\delta})^{-1}\mathbb E_{\rm loop} F
 \le \mathbb E_{\rm hybrid}F
 \le K^5 e^{4m\delta}\mathbb E_{\rm loop}F.
\]
The period, transfer normalization, and spectator weights are unchanged. A bound grows with \(m\delta\); it is not claimed uniformly in arbitrarily long marked time at fixed \(\delta\).

## Compact Wilson input and limitation

Use the exact product of \(k\) active compact SU(2) temporal Wilson kernels with price \(\beta\), before applying the spatial Wilson multiplication in \(T\); \(\ell=\lceil64\beta\log(64k)\rceil\) gives the required \(c,C\) by the previous character bound. One example of a genuine nonproduct coupling is a spatial plaquette term in \(V\), with some of its links active and some among the spectators. If the total oscillation of the spatial terms not already in \(B\) is \(O(1/\ell)\), and \(m=O(\ell)\), the comparison constant stays bounded independently of any unrestricted interactions within \(B\) and of spectator volume. For fixed \(k\) this allows nonzero action over a kinetic time interval \(O(\beta)\) even as each one-step coupling is \(O(\beta^{-1})\). This asserts the indicated tensor-reference compact model, not a product decomposition for arbitrary gauge projection or the native isotropic theory.

For example, at \(m=1\) an active temporal rotor mark \(u=\beta(1-\cos\theta)\) has all fixed positive moments bounded uniformly in \(\beta\) under the genuine coupled loop and hybrid laws in this regime. Under \(\nu\) its density is proportional to \(e^{-u}\sqrt{u(2-u/\beta)}\,du\) on \([0,2\beta]\). On \([1/2,1]\) the normalizer is at least \(1/(2e\sqrt2)\), and the \(p\)-moment numerator is at most \(\sqrt2\Gamma(p+3/2)\). The result follows by the same projected-law bounds, without replacing the local action by a bounded surrogate. This is an actual thermal mark, not the complete physical stress normalization.

For a vacuum-balanced residual known to be active-only, take \(F=|R|^p\) in the original-period low-common-energy bound. But even an unbalanced active mark can acquire spectator dependence in its vacuum balancing correction. The projection comparison does **not** bound such a residual, control an endpoint term, or address near-zero detuning at high common energy. The rare-state comparator still applies to spectator-dependent marks; neither Maxwell nor a small-gap extensive spectator is excluded. At native isotropic Wilson strength the short-buffer potential cost used here is unpaid; absolute oscillation is not a proposed continuum estimate. Next decisive test is to bound the **spectator dependence of the actual signed balancing correction**, or bypass that correction. No trace moment or mass gap claimed.

[Exact finite verification](verify-wilson-source-locality-through-bounded-magnetic-coupling.mjs): 172,800 rational inequalities for the normalized short/long transfer, Gibbs marginal and weighted endpoint transitions across nonproduct finite examples. The finite tests use positive power iterates for the endpoint weighting and test the diagram's inequalities; the analytic Perron equation gives the asserted infinite-power statement.
