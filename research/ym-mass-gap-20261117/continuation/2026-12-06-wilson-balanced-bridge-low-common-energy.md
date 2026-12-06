# Exact endpoint balance gives two low-common-energy factors for a Wilson bridge mark

December 6, 2026 UTC · Track A D1. This changes mechanism from testing coordinate flows to controlling a specific block of the original physical transfer. It does **not** give a power of detuning alone or bound the complete native trace.

## Exact splitting on the actual page

Take a finite spatial Wilson page at positive couplings; use the actual physical positive one-step transfer \(A=T/\|T\|\), positive vacuum \(\Omega\) normalized in gauge-invariant Haar \(L^2\), and a real bounded reflection-symmetric marked \(m\)-step path. The strictly positive continuous kernel on the compact gauge quotient and positivity-improving vacuum allow the Doob transform \(P=\Omega^{-1}A\Omega\) with stationary measure \(d\pi=\Omega^2\,d{\rm Haar}\). It is a selfadjoint positive contraction. The Wilson physical transfer framework is classical; see [Lüscher (1977)](https://bib-pubdb1.desy.de/record/396349). This construction does not use an electric, local-update, or auxiliary clock.

Let \(G(x,y)\) be the conditional expectation of the actual full bridge mark for the two end configurations. This is the ratio of the exact marked block kernel to \(A^m(x,y)\), not its ratio to a kinetic surrogate. It is symmetric by reflection and bounded by the original mark. Work in the reversible joint law \(\nu(dx,dy)=\pi(dx)P^m(x,dy)\). Set
\[
q(x)=\mathbb E_\nu[G\mid X=x],\qquad h=(I+P^m)^{-1}q,\qquad R=G-h(x)-h(y).
\]
No artificial conditioning discards a component: both signed marginals of R vanish, and the original \(m\)-step marked operator decomposes exactly as \(K_G=K_R+M_h A^m+A^m M_h\). The term \(h(x)+h(y)\) is the \(L^2(\nu)\) orthogonal projection onto endpoint sums: orthogonality follows from the two marginals, \(\|h\|_2\le\|q\|_2\), and the endpoint-sum operator has squared lower bound \(2\|h\|_2^2\). In particular \(\|R\|_{L^2(\nu)}\le\|G\|_{L^2(\nu)}\).

On a finite page h is bounded from \(h=q-P^mh\); the \(L^2(\pi)\to L^\infty\) norm of \(P^m\) is finite by kernel continuity and the positive minimum of \(\Omega\). This argument does **not** give a refinement-uniform sup norm. It does give volume-independent constants in every finite \(L^p,\ p\ge2\): the operator \(B=(I-P^m)/2\) has \(L^2\) norm at most \(1/2\) and \(L^\infty\) norm at most 1, so interpolation and the geometric series imply
\[
\|h\|_p\le [2(1-2^{-2/p})]^{-1}\|G\|_{L^p(\nu)}.
\]
The same norms bound R by triangle inequality. An \(L^p\) bound for R must not be substituted into the following spectral inequality with just \(L^2\) wavefunction control.

## A pointwise common-energy upper bound with no rank factor

For \(f,g\in L^2(\pi)\), in conjugated transfer coordinates,
\[
\langle f,\widetilde K_R g\rangle=\tfrac12 {\mathbb E}_\nu[R(\overline f(X)-\overline f(Y))(g(Y)-g(X))].
\]
The same-endpoint terms vanish by either marginal and the two opposite ones agree by symmetry. Write time mesh a, physical energies \(E_i=-a^{-1}\log\lambda_i\) with \(\lambda_i\) the positive eigenvalues of A, and \(\Pi_b=\mathbf1_{[0,b]}(E)\). For \(f\in\Pi_b\), the squared \(L^2\) endpoint increment is \(2\langle f,(I-P^m)f\rangle\le2(1-e^{-ma b})\|f\|_2^2\). Thus
\[
\|\Pi_{b_1}K_R\Pi_{b_2}\|
\le \|R\|_\infty\sqrt{(1-e^{-ma b_1})(1-e^{-ma b_2})}.
\]
The residual annihilates the vacuum at both ends exactly. At the *same original period* \(N>2m\), count one orientation \(E_i<E_j\) with both endpoints at most b. The actual lower-endpoint convention has per-pair weight \(\lambda_i^{N-2m}|(K_R)_{ij}|^2/Z_N\). With \(p_i=\lambda_i^N/Z_N\) this costs at most \(e^{2ma b}\) times \(p_i\); summing the squared row norms over \(i\) and using \(\sum p_i\le1\) proves
\[
\sum_{E_i<E_j\le b} w_{ij}(K_R)\le (e^{ma b}-1)^2\|R\|_\infty^2.
\]
This is pointwise at the actual coupling and is independent of rank, volume heat trace and internal degeneracies as an inequality with this explicit score norm. It does not delete any piece of the original score from the logical accounting.

## Genuine score examples and obstruction

For one actual step, a pure spatial magnetic congruence derivative has \(G=(V(x)+V(y))/2\), hence \(R=0\): **all** of it is in the endpoint term, where there is no such gain. The genuine temporal derivative on the single compact square has \(R\ne0\) for sufficiently large β by the [four-corner ratio](2026-12-06-wilson-square-compact-coordinate-flow-obstruction.md): an endpoint sum cannot change that ratio. On this smooth finite page R nonzero follows even for a.e. equality, by continuity of the representative obtained from \(h=q-P h\). This does not lower-bound its thermal norm (the corners can be exceptional).

Finally a reversible strictly positive four-state comparator shows that even perfectly bounded balanced R does not buy a power of **detuning** at nonzero common energy. Use orthonormal Hadamard directions \(e_0\) constant and \(e_1,e_2,e_3\) mean zero; eigenvalues \(1,\frac12+\epsilon,\frac12,\frac12\), \(0<\epsilon\le1/16\). In probability coordinates let \(L=(e_1e_2^T+e_2e_1^T)/8\). Perturb the symmetric stochastic matrix by \(tL\); for small t it stays stochastic, strictly positive and positive definite. The literal mark \(R_{xy}=L_{xy}/P_{xy}\) is uniformly bounded and already balanced, but its fixed-period pair \(1,2\) has matrix element \(1/8\), positive Gibbs weight and detuning tending to zero. This is not Wilson or the Maxwell model; it separates the exact low-common-energy gain from the missing near-resonance estimate.

**Verification:** Independent internal referee verified the split and spectral powers, finite page and magnetic-versus-temporal distinction. [Finite diagnostics](verify-wilson-balanced-bridge-low-common-energy.mjs) ran 2,368 checks including original-period weights, exact dyadic Dirichlet coefficients and positive-detuning control. The interpolation bound leaves the upgrade from finite \(L^p\) source normalization to a usable thermal-state increment budget open. The endpoint term, the native trace combination, the physical limit, and pairs of high common energy remain unpaid.
