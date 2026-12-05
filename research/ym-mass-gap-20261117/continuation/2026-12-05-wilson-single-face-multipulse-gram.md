# Multiple full-strength pulses on one Wilson seam face form a Gram kernel

December 5, 2026 UTC. Track A / C,D1. Base 10d448ac5590b4b2983b948a472d09b7bce38040. The [two-pulse result](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) used one character label after two Haar integrations. Multi-pulse integrations do not reduce to that scalar formula, but recoupling does not destroy positivity in this geometry. This is a specific open-arc representation in the spirit of classical [Osterwalder–Seiler spatial reflection positivity](https://doi.org/10/df78rp); no claim of originality for that general principle.

## Actual conditional paths and nested suffix operators

Keep both full internal Wilson actions and the actual kinetic links across a zero-magnetic seam. For a single nonwrapping crossing face with crossing edges \(x,y\), activate \(k\) distinct times \(t_0=0<\cdots<t_{k-1}=D\le N/2\) at strengths \(g_j\ge0\) (in particular \(g_j=\beta\)). Parallel transport side links to the initial frames. In the opened comparison, replace only the complementary arc of length \(N-D\) on \(x,y\) by the constant kernel. The conditional crossing tracks \(X,Y\) then have independent identical stationary central Wilson laws. The comparison to the actual normalized internal law has relative error \(O(\epsilon_{N-D}+m\epsilon_N)\) as in the two-pulse proof when this quantity is small, with \(m\) total crossing edges. The infinite character expansion or pulse strength does not enter the relative error: the period comparison is applied pointwise to the positive Boltzmann weights before expansion.

For each label tuple \(\mathbf n=(n_0,\ldots,n_{k-1})\), let \(\Psi(L)=\bigotimes_j \rho_{n_j}(L_j)\) and write \(H_{\mathbf n}=\mathbb E\Psi(X)\), all representations unitary. Write the central transition as a right increment \(X_j=X_0 h_1\cdots h_j\) with \(X_0\) Haar and \(h_i\) independent with the actual normalized \(t_i-t_{i-1}\) step Wilson distribution. Then
\[
H_{\mathbf n}=P_{\rm Inv}\prod_{i=1}^{k-1} S_i,\qquad
S_i=\mathbb E\left[I_{j<i}\otimes\bigotimes_{j\ge i}\rho_{n_j}(h_i)\right].
\]
This is an ordered factorization of the tensor representation, not a product of averaged individual links. Each \(S_i\) is positive because on each irrep of its diagonal suffix it has the actual multiplier \(\kappa_n(\beta)^{t_i-t_{i-1}}\). The suffixes are nested. The narrower central average commutes with the wider diagonal action (the narrower \(h_i\) is simply conjugated), hence with its average. Each also commutes with the whole diagonal Haar projector. Thus \(H_{\mathbf n}\ge0\), with all coupled tensor branches retained.

## Gram form and a retained low-label contribution

Normalize each pulse by its constant character coefficient \(a_0(g_j)\). After expansion the coefficient of a tuple is \(\alpha_{\mathbf n}=\prod_j d_{n_j}\kappa_{n_j}(g_j)\ge0\). The expected character product is the trace
\[
\mathbb E\operatorname{Tr}\{\Psi(L)\Psi(Y)\Psi(R)^*\Psi(X)^*\}
=\operatorname{Tr}\{\Psi(L)H_{\mathbf n}\Psi(R)^*H_{\mathbf n}\}.
\]
The latter is the Hilbert–Schmidt pairing of \(H_{\mathbf n}^{1/2}\Psi(L)H_{\mathbf n}^{1/2}\) and its right counterpart. Thus the factor \(B_k(L,R)\) is the Gram pairing of one direct sum of these features, weighted by \(\sqrt{\alpha_{\mathbf n}}\). It is pointwise positive because it also equals the original opened integral of positive Boltzmann factors. For finite couplings the norm of each feature family is finite: at equal histories its squared norm is \(B_k(L,L)\le\prod_j e^{g_j}/a_0(g_j)\). That bound follows before expansion, so infinite summation, side expectations, and the covariance identity follow by truncation and Cauchy–Schwarz. Reflection of the two side laws identifies the actual lifted histories as in the two-pulse construction. Features depend only on their residual gauge invariant content because \(H_{\mathbf n}\) is supported on the full diagonal invariant space at each path endpoint.

For two mirrored blocks, let \(\mu=\mathbb E\Phi\), \(\nu=\mathbb E(F\Phi)\) for that direct sum and the same scalar \(F\) on both halves. Put \(Z_k=\|\mu\|^2\). Exact normalization gives
\[
\operatorname{Cov}_{B_k}(F_L,F_R)
 =\big(\|\mu\|^2\|\nu\|^2-|\langle\mu,\nu\rangle|^2\big)/Z_k^2.
\]
The all-zero tuple is the constant feature. The tuple with \(n=1\) at just two selected times and zero at all others is exactly the original single real character feature \(\sqrt{w_1}\chi_1\) of that time rectangle. Indeed trivial spins remove all intervening marks from that tuple, and the surviving invariant in \(V_1\otimes V_1\) has dimension one. Its actual-time kinetic price is unchanged. The \(2\times2\) coordinate minor of those two features is nonnegative, and contributes \(w_1\operatorname{Var}(\chi_1)^2\) for \(F=\chi_1\) of that rectangle. Other minors can only add to the numerator. The denominator, however, can grow with the number of restored pulses; no termwise lower bound on normalized covariance independent of \(k\) follows.

If two selected times are adjacent and all amplitudes are \(\beta\ge1\), \(w_1=\kappa_1(\beta)^4\ge c>0\) and the earlier conditional plaquette argument gives \(\operatorname{Var}(\chi_1)\ge c(1+\beta)^{-2}\). The elementary Haar integral near the identity gives \(e^\beta/a_0(\beta)\le C(1+\beta)^{3/2}\), and therefore the covariance in the actual multi-pulse law has the bound
\[
\operatorname{Cov}_{\rm pulses}(F_L,F_R)
 \ge c\,C^{-2k}(1+\beta)^{-3k-4}
       - C_0(\epsilon_{N-D}+m\epsilon_N).
\]
This is positive, for instance, for fixed \(k\) on the same fine fixed-period pages as before. It applies only when the long-arc error is smaller than the displayed signal; it is not a useful uniform lower bound at a full physical pulse density.

## Limits and follow-up

The proof resolves the proposed recoupling obstruction for this one face with multiple pulses. It does not prove arbitrary recoupling weights positive, or positivity for arbitrary non-mirror observables. It gives no magnitude or decay for the complete normalized neutral trace at fixed physical separation. In particular one cannot discard a long arc containing further seam interactions, or read a physical gap from the suffix eigenvalues, and the success of this Gram decomposition is compatible with gapless positive transfer comparators. The next independent test is whether it survives **different faces sharing a crossing edge**, where neither of the two independent tracks nor the separate face tensor pairing can be copied without checking the resulting network.

Separate internal referee checked the nested commutation, exact charge contractions, normalization, and retained coordinate lower bound. [Fixture](verify-wilson-single-face-multipulse-gram.mjs): 4,638 exact finite-group checks of direct versus nested tensor averages, symmetry and positive quadratic forms. The group is a fixture for the algebra; actual SU(2) positivity was proved from the Wilson multipliers.
