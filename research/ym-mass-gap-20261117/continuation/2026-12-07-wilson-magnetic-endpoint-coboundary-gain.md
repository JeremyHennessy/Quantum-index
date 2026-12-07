# Two endpoint difference factors for a magnetic multiplication coboundary

December 7 UTC · Track A C/D1. Pivot from the [balanced bridge remainder](2026-12-07-wilson-local-balance-without-spectator-poisson.md) to an actual spatial Wilson multiplication mark. A local coboundary in the vacuum Doob kernel gains **one full power of common energy in amplitude**, not the square-root power obtained by estimating the product increment first. The mechanism is exact and applies to the literal fundamental plaquette in the controlled compact coupled benchmark below. It is not a low-detuning estimate or an identification of the full renormalized native source.

## Product rule on the original transfer

Use \(A\) the Perron-normalized positive transfer and \(P\) its reversible vacuum Doob transform, and work in vacuum coordinates. Set \(Q_*=P^m\), \(L_*=I-Q_*\), and \(u_b=1-e^{-ma b}\). For a bounded real function \(g\), let \(V=L_*g\), with an optional constant removed from the source (a scalar multiplication affects no unequal-energy entry). In the stationary \(m\)-step edge law \(\nu\), reversibility and the product rule for \(L_*\) give
\[
\begin{split}
 \langle f,M_V k\rangle
 &=\langle L_*f,M_g k\rangle+\langle f,M_g L_*k\rangle\\
 &\quad-\mathbb E_\nu[g(X)(\bar f(X)-\bar f(Y))(k(X)-k(Y))].
\end{split}
\]
Indeed the conditional product of increments is \(Q_*(\bar f k)-\bar f Q_*k-k Q_*\bar f+\bar f k\). Unlike directly bounding the increment of \(\bar f k\), each of the last two individual increments can now be charged. For unit vectors \(f,k\) in the spectral bands \(E\le b_1,b_2\) their stationary increment norms are at most \(\sqrt{2u_{b_1}},\sqrt{2u_{b_2}}\). The first two terms pay \(u_{b_1}\) and \(u_{b_2}\) by spectral calculus. Thus
\[
 \|\Pi_{b_1}M_{(I-P^m)g}\Pi_{b_2}\|
 \le ( \sqrt{u_{b_1}}+\sqrt{u_{b_2}})^2\|g\|_\infty.
\]
No global heat bound, rank factor, or spectral hypothesis away from these bands is invoked. The vacuum row is exactly \((1-\lambda_j^m)g_{0j}\), since the vacuum has constant Doob wavefunction.

At the same actual original period \(N>2m\), put \(\mathcal W_b(C)=Z_N^{-1}\sum_{E_i<E_j\le b}\lambda_i^{N-2m}|C_{ij}|^2\). For \(C=M_VP^m+P^mM_V\), the compressed norm is at most \(8u_b\|g\|_\infty\). Summing weighted squared row norms gives
\[
 \mathcal W_b(C)\le64e^{2ma b} u_b^2\|g\|_\infty^2.
\]
These endpoint terms have not been contact-subtracted. They are exactly the derivative from applying spatial congruence at the two endpoints of the \(m\)-step block; use an additional factor \(1/2\) in amplitude if differentiating the standard half-weight congruence. This is not a derivative of all interior magnetic weights.

## Literal plaquette on the controlled coupled model

Use the [compact Wilson local reference](2026-12-07-wilson-source-locality-through-bounded-magnetic-coupling.md) with independent central SU(2) active kinetic links \(Q\), and put \(V_0=\frac12\mathrm{ReTr}(U_1U_2U_3^{-1}U_4^{-1})\) on a square of four distinct active links. Conditional integration over any one link gives its fundamental eigenvalue \(r=I_2(\beta)/I_1(\beta)\) independently of orientation; successive integration gives \(Q^m V_0=r^{4m}V_0\). For the centered (modulo a scalar, not necessarily zero coupled vacuum mean) endpoint \(V=c_*V_0\), take
\[
 g=\frac{c_* V_0}{1-r^{4m}},\qquad
 V=(I-P^m)g+(P^m-Q^m)g .
\]
Here \(c_*\) is the exact chosen coefficient and cannot be discarded uniformly in refinement. The [active Doob row comparison](2026-12-07-wilson-local-balance-without-spectator-poisson.md) pays the last multiplication in sup norm by \(\eta\|g\|_\infty\). It therefore gives
\[
 \mathcal W_b(M_VP^m+P^mM_V)
 \le4 e^{2ma b}(4u_b+\eta)^2\,\frac{|c_*|^2}{(1-r^{4m})^2}.
\]
For fixed active size and \(m\ge c_0\beta\), the denominator is bounded away from zero by the kinetic estimate \(r\le 1-1/(64\beta)\). Coupling may be an actual spatial Wilson weight with bounded, sufficiently small integrated oscillation across the local mixing buffer; no restriction on internal spectator dynamics is needed. At zero interposed coupling the estimate is uniform over the spectator with a true quadratic common-energy gain. At small coupling the charged error is explicit. No native isotropic or gauge-projected product structure is assumed. At logarithmic bare coupling a block of order \(\beta\) is generally microscopic in physical units; physical source coefficients and continuum normalization, not only time factors, must be controlled.

## Checks and sharp scope

Set up a four-state reversible comparator with normalized Hadamard characters \(1,e_1,e_2,e_3=e_1e_2\), eigenvalues \(1,1-u,1-2u,1-2u\), and \(0<u<1/4\). Its Markov entries are strictly positive (off-diagonal numerator \(2u+u e_1(x)e_1(y)\) in uniform coordinates). For \(m=1,g=e_3\), the \(1,2\) transition of \(M_{(I-P)g}\) is exactly \(2u\). The endpoint operator has a squared original-period weight of order \(u^2\) for fixed finite \(N\), including strictly unequal energies. One cannot improve the common-energy order from the product rule alone. Distinct eigenvalues may also be taken arbitrarily close near a nonzero common energy without shrinking the multiplication entry, by continuity from the refresh transfer; no detuning power is supplied. A gapless Maxwell comparator can share the algebra; the proof does not exclude hidden spectral weight. The native normalized magnetic label need not be the bare plaquette, the spatial stress need not admit a local bounded coboundary, and coherent/nonflat and rare-field costs are unpaid.

Next: test whether the complete native signed endpoint combination admits a source-weighted coboundary charge independent of long-wavelength neutral propagation. Do not use a global inverse of \(I-P^m\) whose bound would assume the desired physical gap. Nothing here establishes the missing trace moment or a mass gap.

[Exact matrix verification](verify-wilson-magnetic-endpoint-coboundary-gain.mjs): 87,550 checks of strictly positive stochastic kernels, the discrete product rule and the nonzero low-common-energy comparator entry.
