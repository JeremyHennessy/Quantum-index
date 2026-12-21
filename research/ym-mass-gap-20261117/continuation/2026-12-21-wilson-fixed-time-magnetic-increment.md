# Lift the original Wilson magnetic time-block estimate to a single time

December 21 UTC · Track A A1/C/D1 · actual coupled, compact, Gauss-projected SU(2) Hamiltonian in the ordered time-continuum limit. The earlier [magnetic block theorem](2026-12-12-wilson-magnetic-time-block-tail.md) controls duration-weighted plaquette action, and explicitly leaves instantaneous peaks unpaid. The new step is an original-period, volume-free exponential tilt of **the change between two times**, followed by that established block theorem. This pays the fixed-time local magnetic source amplitude and its temporal continuity. It does not pay connected neutral infrared propagation.

## 1. A same-period increment inequality on the actual physical Hilbert space

At fixed spatial regulator take the genuine Hamiltonian \(H=-a_0\sum_e\Delta_e+\gamma\sum_p h_p\), \(a_0=(2I)^{-1}\), \(h_p=1-\tfrac12\operatorname{Re}\operatorname{tr}U_p\), with kinetic inertia \(I\) (the prior note denotes it by \(\kappa\)); harmless fixed metric factors can be absorbed in constants. Restrict to the Gauss-invariant subspace, with \(Z_B=\operatorname{Tr}_{\rm phys}e^{-BH}\). Its compact heat trace is finite. For a real smooth gauge-invariant multiplier \(f\), \(L_f^2=\sup|\nabla f|^2\) on the full product metric, and \(0<t<B\), the original path satisfies
\[
 \mathbb E_B e^{\lambda(f(t)-f(0))}
 \le \exp\bigl(t a_0\lambda^2 L_f^2\bigr),\qquad \lambda\in\mathbb R. \tag{1}
\]
Here the path expectation is the same physical Feynman–Kac loop with its original gauge closure; no condition on a bridge endpoint is taken. The sign can be reversed with \(\lambda\).

Here is the trace estimate behind (1). Let \(W_\lambda=e^{\lambda f}\), \(C_t=W_\lambda e^{-tH}W_\lambda^{-1}\), and \(c=a_0\lambda^2 L_f^2\). All multipliers preserve the Gauss sector. The real form of \(W_\lambda H W_\lambda^{-1}\) is \(H-a_0\lambda^2|\nabla f|^2\), at least \(H-c\). This follows by integration by parts: the first-order drift plus its half-divergence is skew and the magnetic multiplication is unchanged. Smooth invariant vectors are a core and remain smooth under the exact bounded similarity of the heat evolution; the derivatives are justified there and extend by density. This is the standard [Davies exponential-conjugation](https://www.cambridge.org/core/books/abs/heat-kernels-and-spectral-theory/preface/3050E637367617EFC24A7EECB5882267) idea, with its trace cost kept rather than substituting a ground-energy bound.

On the antisymmetric \(k\)-fold product, the real generator form is bounded below by \(\sum_{j=1}^kE_j-kc\), where the \(E_j\) are the ordered original physical energies (count multiplicities). Indeed the sum of the \(k\) copies of \(H\) has that spectral bottom on the exterior power, and the bounded negative form allowance is at most \(kc\). Differentiating the squared propagated norm on the smooth product core and using Gronwall therefore gives
\[
 \prod_{j=1}^k s_j(C_t)\le e^{kct}\exp(-t\sum_{j=1}^k E_j).
\]
The norm of the exterior power is the product of its leading singular values (compact singular-value expansion). For clarity the passage to Schatten bounds uses only weak log-majorization: for the first \(n\) ordered logarithms on each side the positive-part sums above any threshold \(u\) are maxima of prefix sums minus \(ku\), and hence are ordered. Integrating those inequalities with \(p^2e^{pu}\,du\) and then taking \(n\to\infty\) yields \(\|C_t\|_p\le e^{ct} Z_{pt}^{1/p}\). This is not a PSD inequality between nonsymmetric kernels.

Feynman–Kac gives the numerator of (1) as \(\operatorname{Tr}_{\rm phys}(e^{-(B-t)H} C_t)\) with the matching assignment of the two endpoint signs. Use \(p=B/t\), \(p'=B/(B-t)\). Trace Hölder gives \(e^{ct} Z_B^{1/p}Z_B^{1/p'}=e^{ct}Z_B\). This cancellation is essential: an operator-norm estimate would leave an uncontrolled \(Z_{B-t}/Z_B\), and a full-volume Gibbs overlap would not yield (1). Constants are independent of exterior fields, \(B\) and the number of links, except for the shown difference time and the gradient of the actual multiplier. The result also applies to \(t=0\) by continuity. On compact finite boxes every multiplier here is bounded so all two-time traces and the loop proof agree without an additional path integrability assumption.

## 2. The instantaneous magnetic amplitude, without an action spike hypothesis

Use the exact geometry of the earlier magnetic-block theorem: \(b=\sqrt{I\gamma}\ge2\), \(t_*=\sqrt{I/\gamma}\), \(B\ge2t_*\), spatial tori of side \(L=4\cdot2^k\) with \(k\ge1\), and its exact block length \(t_c\in[t_*,2t_*)\). For a genuine plaquette use \(f_\varepsilon=\sqrt{h_p+\varepsilon}\). In the unit round normalization \(w=\tfrac12\operatorname{Re}\operatorname{tr}U_p\) has total squared gradient \(4(1-w^2)\), from the four link isometries; hence \(\sup|\nabla f_\varepsilon|^2\le2\) since \(1-w^2\le2(1-w)\). For a fixed different kinetic metric let \(C_\nabla\) be the corresponding finite bound. Uniform convergence passes (1) to \(f=\sqrt{h_p}\). In particular \(\sqrt b(f(t)-f(0))\) has a centered sub-Gaussian moment bound with parameter at most \(C_\nabla t/(2t_*)\). The Gaussian tail from optimizing (1) in both signs then gives an exponential square moment at a fixed small coefficient uniformly for \(0\le t\le t_c\).

Use the pathwise inequality
\[
 b h_p(0)\le 2X_{p,t_c}
       +\frac{2b}{t_c}\int_0^{t_c}(f(t)-f(0))^2\,dt ,
 \quad X_{p,t_c}=\frac b{t_c}\int_0^{t_c}h_p(t)\,dt .
\]
Cauchy–Schwarz with the proved block exponential estimate, followed by Jensen on the *increment* term, proves for any sufficiently small fixed \(\epsilon>0\) (e.g. \(4\epsilon<\min(1/2,1/(8C_\nabla))\))
\[
 \boxed{\quad \mathbb E_B e^{\epsilon b h_p(0)}
       \le \exp\{C(1+\log b/L)\} .\quad} \tag{2}
\]
The Jensen inequality applies to the known two-time increments, not in the wrong direction to the one-time magnetic action. This also proves a rarity-weighted bound for the instantaneous source by sacrificing a fixed fraction of \(\epsilon\). Stationarity makes (2) time independent; with \(B\to\infty\) at each fixed box it holds on the same Hamiltonian ground state (or normalized ground projection), without interchanging the volume and time limits. At fixed bounded \(\log b/L\), for every fixed finite \(q\ge1\),
\[
 \|b(h_p(t)-h_p(0))\|_{L^q(\mathbb P_B)}
 \le C_q\sqrt{t/t_*},\qquad 0\le t\le t_c.
\]
Use \(h_t-h_0=(f_t-f_0)(f_t+f_0)\), Hölder, the time-specific Gaussian tail and the \(2q\) moment from (2). This is a positive-path estimate; it is not an operator-norm time-continuity claim.

## 3. Exact-rest significance and limit

At exact zero momentum the signed kinetic-minus-magnetic scalar differs off the stationary spectral blocks from \(-2\gamma V^{-1/2}\sum_p h_p\) by the total Hamiltonian (and harmless conventions). Thus its bounded magnetic representative now has true local \(L^q\) moments of scale \(\gamma/b=1/t_*\) in the original thermal and vacuum states, not the crude operator supremum of order \(\gamma\). For example each local Hermitian stencil in the magnetic representative, multiplied by the prescribed length \(\ell\) with \(\ell/t_*\) bounded, has a bounded stationary second moment; Cauchy–Schwarz then controls the *individual* real-time commutator expectations uniformly in the box, temperature and \(b\) on this scaling path, before any extra continuum field renormalization. That new estimate can pay the local source norm in a later thermal-vacuum comparison without assuming atypical plaquette endpoints are negligible. It does not bound the coherent spatial sum over the inside of the cone, a Gibbs-vacuum state difference through a physical ball, or a positive-frequency neutral transition. Maxwell has analogous local moment control without a mass gap. Log-soft spectra and the [fixed interacting thermal comparator](2026-12-21-fixed-thermal-rare-pattern-lines.md) also show why local amplitude bounds must not be promoted to the missing inverse moment.

[Replay](verify-wilson-fixed-time-magnetic-increment-2026-12-21.mjs): 20,878 exact scalar/gradient checks and 15,360 labeled floating-point matrix smoke checks of singular values, Schatten interpolation and unchanged trace normalization. The physical form, majorization and fixed-time exponential amplitude bounds are established analytically; no external review, isotropic finite-step continuum theorem or mass-gap claim.
