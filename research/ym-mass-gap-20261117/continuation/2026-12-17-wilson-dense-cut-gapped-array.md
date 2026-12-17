# A dense high-label cut loses its separation even in an array of gapped compact Wilson plaquettes

December 17 UTC · Track A C/D1 · exact SU(2) Wilson action and Gauss states on a **disjoint union of open plaquettes**, not on a connected periodic three-torus. This tests the tempting extensive extension of the [fixed-cut coherent source bound](2026-12-17-wilson-cut-coherent-source-locality.md). The failure concerns the actual spectral separation and actual normalized source, not merely a poor estimate of a global partition function.

## 1. Exact one-face law and high-label tail

For a single four-link open plaquette impose Gauss invariance at all four vertices. Fixing a spanning tree leaves conjugation-invariant functions of the remaining holonomy, with normalized Haar class measure. In the orthonormal character coordinate \(\chi_n\) for highest weights \(n\ge0\), all four links carry \(n\), and \(\chi_1\chi_n=\chi_{n+1}+\chi_{n-1}\), \(\chi_{-1}=0\). In the previous metric convention \(a=(2\kappa)^{-1}\),
\[
 (hu)_n=[4a n(n+2)+\kappa]u_n-b(u_{n+1}+u_{n-1}),\qquad b=\kappa/2 .
\]
The open-plaquette loop reduction is standard; compare [Mathur–Sreeraj, §3](https://arxiv.org/abs/1410.3318). The Jacobi operator has compact resolvent (bounded off-diagonal perturbation of confining diagonal) and a simple ground eigenvalue \(E_*\) with strictly positive coefficients \(u_n\). For example the irreducible Jacobi positivity follows by a path expansion of its heat kernel with the diagonal retained, or by replacing components by their absolute values in the variational principle and using the connected recurrence. Thus the plaquette has a fixed strictly positive gap, \(0<\Delta=e_1-E_*\) at each fixed \(\kappa>0\), and \(0\le E_*\le\kappa\).

For all sufficiently large \(n\), \(d_n=4a n(n+2)+\kappa-E_*\) satisfies \(d_n>2b\); let \(G_n=\langle e_n,(h_{\ge n}-E_*)^{-1}e_n\rangle\). The tail equation gives \(u_n/u_{n-1}=bG_n\). Schur elimination gives \(G_n=(d_n-b^2G_{n+1})^{-1}\), with \(0<G_{n+1}\le (d_{n+1}-2b)^{-1}\). Consequently
\[
 \frac{u_n}{u_{n-1}}=\frac{\alpha}{(n+1)^2}\bigl(1+O_\kappa((n+1)^{-2})\bigr),\qquad
 \alpha=b/(4a).
\]
The errors are absolutely summable in the product. The later positive square tail is comparable to its first term, yielding
\[
 p_q=\sum_{n\ge q}u_n^2\asymp_\kappa \frac{\alpha^{2q}}{[(q+1)!]^4}
\]
as \(q\to\infty\) at fixed \(\kappa\). Both constants are strictly positive. This is a proved cutoff-tail estimate for this exact compact open geometry, not for a periodic interacting ground state.

## 2. Two exact multicut failures and their scale

For \(N\) disjoint plaquettes take \(H_N=\sum_i h_i\), vacuum \(\Psi=u^{\otimes N}\), additive vacuum energy \(NE_*\) and the same strictly positive many-body gap \(\Delta\) for every \(N\). Retain \(P=\bigotimes_i1_{n_i<q}\) and remove \(Q=I-P\) (having at least one high label). Write \(\theta=1-p_q\), \(D=QH_NQ\), \(C=QH_NP\). All projections here preserve the diagonal domain, and \(C\) is bounded. Then exactly
\[
 \|P\Psi\|^2=\theta^N,\qquad \|C\|=b\sqrt N .
\]
For the connector norm the \(N\) one-step crossing outputs belong to orthogonal spaces with precisely one high index. Thus \(C^*C=b^2\sum_i 1_{n_i=q-1}P\), whose maximum is reached at the all-\((q-1)\) retained vector. The same orthogonality is not a source of smallness once the number of cuts grows.

The \(Q\)-projected exact vacuum gives the quantitative sharp-in-exponential-rate upper test
\[
 0\le \inf\operatorname{spec}D-NE_*
 \le \frac{N b\,u_q u_{q-1}\,\theta^{N-1}}{1-\theta^N}.
\]
Indeed \((D-NE_*)Q\Psi=-CP\Psi\); each crossing contributes \(-b u_q u_{q-1}\theta^{N-1}\). Positive \(u_n\) makes \(\theta<1\) for every fixed \(q\), so the discarded block reaches arbitrarily close to the true vacuum although the actual first physical gap stays fixed. Conversely the true gap gives \(D-NE_*\ge \Delta\,\theta^N Q\) as a form since \(\|Q\Psi\|^2=1-\theta^N\). This verifies the exponential rate in volume up to the prefactor for fixed \(q\). Hence the pair of prerequisites in the fixed-cut filter, separation and bounded ratio of connector to separation, cannot both be extended this way.

If cutoff grows with volume, \(\theta^N\) is governed by \(N p_q\). At \(q=\lfloor c\log N/\log\log N\rfloor\), the retained ground norm tends to zero when \(c<1/4\) and tends to one when \(c>1/4\), by \(\log p_q=-4q\log q+O_\kappa(q)\). No claim at the critical scale from this leading formula. Restoring vacuum overlap alone need not restore a favorable connector estimate: the exact \(b\sqrt N\) is independent of the cutoff. These checks distinguish geometric extensivity from correlation or lack of a true gap.

## 3. The removed part genuinely carries a normalized signal

Use the original centered one-face multiplication \(m=2\kappa(1-\operatorname{Re}U)-\langle u,2\kappa(1-\operatorname{Re}U)u\rangle\). Its ground-state variance is strictly positive because \(m\) is nonconstant and the compact Schrödinger ground state is positive almost everywhere (in the holonomy description, the induced class Laplacian heat is positivity improving). Choose any excited eigenstate \(v\) with \(z=\langle v,mu\rangle\ne0\), available by spectral completeness. With \(M_N=N^{-1/2}\sum_i m_i\), the normalized symmetric excitation \(\Phi=N^{-1/2}\sum_i u^{\otimes(i-1)}\otimes v\otimes u^{\otimes(N-i)}\) has energy \(NE_*+(e_v-E_*)\) and exactly \(\langle\Phi,M_N\Psi\rangle=z\). The dimension and normalization do not dilute the signal. If \(P_1\) is the single-face retained projector, its projected norm is
\[
 \|P\Phi\|^2=\|P_1v\|^2\theta^{N-1}+(N-1)|\langle P_1u,P_1v\rangle|^2\theta^{N-2}
\]
for \(N\ge2\) by taking the diagonal and off-diagonal terms separately. Both projected exact vectors vanish at fixed \(q\) while the physical spectral line stays finite. The bare comparison \(\langle P\Phi,M_NP\Psi\rangle\) tends to zero even using \(\|M_N\|\le\sqrt N\|m\|\). This does not exclude a different collective isometric representation; it falsifies bare global projection inference and the direct discarded-block separation condition. It neither constructs a soft periodic Wilson state nor establishes an infrared lower bound.

## 4. Verification and decision

An independent executable Jacobi/Sturm and continued-fraction check across eleven couplings and two finite Jacobi sizes, plus an explicit tensor enumeration through five plaquettes, passed 2,852 assertions. The exact analytical proof above uses the infinite positive Jacobi tail; finite arithmetic is a regression fixture. The fixed-cut theorem is unaffected. A physically gapped system with the original compact magnetic and kinetic terms thus defeats the direct dense extrapolation, even with no correlations among plaquettes. Maxwell, coherent neutral transmission and low/hidden spectral weight still need separate tests in the connected Wilson theory. Do not replace the charged or near-zero physical spectrum by electric labels. Pivot from one global exclusion to genuinely source-local relative insertions or a connected conditioned-exterior estimate retaining the high sectors. The original normalized neutral signal, inverse moment, physical scaling and the mass gap are open.
