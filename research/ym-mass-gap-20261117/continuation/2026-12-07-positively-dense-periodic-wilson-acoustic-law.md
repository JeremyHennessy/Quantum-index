# Dense periodic Wilson path prices change, but cannot cancel, the thermal acoustic logarithm

December 7 UTC · Track A C/D1. Previous [bounded-defect work](2026-12-07-acoustic-wilson-bounded-path-defects.md) could not address a positive density of modified paths. For any fixed positive periodic pattern of actual temporal Wilson prices, the ordered compact thermal logarithm survives optimal scalar spatial–temporal balance. Its coefficient changes according to the **mean temporal price factor**, not the mean inverse price. This treats a dense interacting change in this graph, not arbitrary four-dimensional inhomogeneity.

## The periodic coefficient in the actual ordered Wilson law

Keep the \(h\)-path graph of length g and the same compact spatial and true price-weighted temporal marks as in the bounded-defect calculation. Let the positive relative temporal prices \(\tau_i\) repeat with fixed period \(p\); the entire strip can change. The fixed-geometry Wilson chart produces the matrix \(C=g B\operatorname{diag}(\tau_i^{-1})B^\mathsf T\) and the Gaussian right/left endpoint score calculation still applies. Write \(r_i=\tau_i/g\), \(\overline r=p^{-1}\sum_{i=1}^p r_i\) and \(g_{\rm eff}=\overline r^{-1}=g/\overline\tau\). The form of C on face values \(f_i\), \(1\le i<h\), is \(\sum_{i=1}^h (f_i-f_{i-1})^2/r_i\) with zero exterior values. Thus it is not the constant-coefficient matrix with conductance equal to the arithmetic mean of \(g/\tau_i\).

Derive the low band directly. At eigenvalue z let \(Q_i=(f_i-f_{i-1})/r_i\). The update \(Q_{i+1}=Q_i-z f_i,\ f_{i+1}=f_i+r_{i+1}Q_{i+1}\) has matrix
\[
 M_i(z)=\begin{pmatrix}1-r_{i+1}z&r_{i+1}\\-z&1\end{pmatrix},\qquad \det M_i=1.
\]
For one period its product has discriminant
\[
\Delta(z)=2-p(\textstyle\sum_i r_i)z+O(z^2).
\]
Indeed at zero the factors are shears. To differentiate the trace in the factor \(M_i\), cycle all the other shear factors around it; their combined upper-right entry is \(\sum r-r_{i+1}\). The derivative trace there is \(-r_{i+1}-(\sum r-r_{i+1})=-\sum r\). Summing over the p locations gives the formula exactly, including p=1. A Bloch phase \(e^{ip\kappa}\) satisfies \(\Delta(z)=2\cos(p\kappa)\), so the unique acoustic branch has
\[
 z(\kappa)=g_{\rm eff}\kappa^2+O(\kappa^4).
\]
The determinant condition also shows that for sufficiently small positive z only the acoustic pair of phases \(\pm p\kappa\) can occur; \(\Delta'(0)\ne0\) and all phases away from zero stay off this branch.

## Open boundary counting and inverse-energy budget

Compare the open matrix of \(h-1\) rows with the periodic ring of the next **strictly larger** multiple of p (at least three nodes, irrelevant for large h). The open matrix is the principal submatrix after removing the extra contiguous nodes: the two boundary diagonals still include the edge to the removed node, i.e. Dirichlet rather than free boundaries. Cauchy interlacing shifts the counting function by at most \(O(p)\). On the ring the allowed per-site phases are spaced by \(2\pi/m\) for m ring nodes, so the positive acoustic count for threshold z small is \(h\kappa(z)/\pi+O_p(1)\), including the harmless ring zero. Uniform ellipticity of the open form gives the accompanying \(\varepsilon_j\asymp j/h\) for \(\varepsilon_j=2\operatorname{arsinh}(\sqrt{z_j}/2)\). Inverting the counting relation and using the quartic dispersion error, for fixed small \(\eta>0\) and \(j\le\eta h\) the reciprocal comparison to \(h/(\pi\sqrt{g_{\rm eff}}\,j)\) has error \(O((h/j)[p/j+(j/h)^2])\), using ellipticity for the first bounded indices. For indices between \(\eta h\) and \(h/N\) their normalized inverse-energy sum is \(O(1)\), so
\[
 \frac1{h-1}\sum_{j\le h/N}\varepsilon_j^{-1}
 =\frac{\log(h/N)}{\pi\sqrt{g_{\rm eff}}}+O(1).
\]
The bound is independent of h,N as \(N/h\to0\) at fixed pattern and g, not uniform as the repeat length grows.

For the [original-period exact Gauss twist](2026-12-07-balanced-score-thermal-width-log.md), both the global upper and lower squeeze bounds and the angle second-moment estimate required only \(\varepsilon_j\asymp j/h\). Their remainders therefore remain \(O(N^{-2})\). Applying the reciprocal sum above in the balanced scalar cost and the [positive weighted variance optimization](2026-12-07-acoustic-wilson-optimal-thermal-balance.md) gives
\[
 \inf_{c\in\mathbb R} I(S-cD)
 =\frac{3}{512\pi\sqrt{g_{\rm eff}}}\,N^{-2}\log(h/N)+O_{g,\tau,p}(N^{-2}).
\]
In fact the optimal saving is only \(O(N^{-2})\) by the same first-mode lower bound on \(W_0\) and upper bound on \(W_1\). This is nonzero for any fixed positive finite periodic prices. A uniform scaling of all prices recovers the constant effective conductance formula. At fixed h,N the same normalized two-score compact cutoff form converges, with positive temporal quadratic coefficient, so the infimum has this ordered lower bound before removal of the cutoff. No jointly uniform compact error is provided.

## Verification and relevance

The independent fixture checks 1,024 first discriminant coefficients by exact integer matrix products, numerically compares the small Bloch roots with \(g_{\rm eff}\), and checks the actual open tridiagonal inverse-energy sums via a separate Sturm solver through width 1024 (1,072 checks total). The asymptotic coefficient uses the explicit discriminant, boundary interlacing and earlier exact twist calculation, not a numerical fit. This advances from fixed rank to a positive density of modified paths but still compares a controlled strip and order of limits. The same behavior is possible for a gapless Gaussian theory. A nonperiodic typical exterior, finite physical spacetime separation and the full signed stress trace remain unpaid; no physical gap follows. A next investigation should change from energy-density comparisons to a source-local propagation estimate with real boundary conditioning.

[Independent fixture](verify-positively-dense-periodic-wilson-acoustic-law.mjs).
