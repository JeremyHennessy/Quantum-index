# A physical-normalization budget for the high Euclidean-time sector of the unchanged Wilson law

December 12, 2026 UTC · Track A C/D1 · exact base 77db68653d0f8594fb6e26550e45ad9ed1115e82 · branch-only research.

**Result.** For the complete signed *Hamiltonian-cell* probes at fixed positive spatial separation, one can remove the high Euclidean-time harmonic tail with an error smaller than any prescribed spatial mesh power, even after any fixed polynomial source amplification. This uses the unchanged Wilson transfer, the original period, and both full Gibbs endpoints. A sharp, explicit bound holds also when the original period grows: the cutoff count is of order \(B\log(1/\ell)\), not a fixed number of temporal modes. The remaining covariance includes the slow interacting exterior means and all low Euclidean harmonics. Even knowing all higher harmonics to an error tending to zero cannot pay an inverse physical frequency moment. No assertion is made that the physically calibrated continuum trace is identified with this signed Hamiltonian cell.

## 1. Original source, physical distance and two complementary normalizations

Use the hypotheses of the [full interacting coarse-cone bound](2026-12-12-wilson-refined-outer-cone.md), with time refinement taken first on each finite spatial torus. Write \(\ell\) for the spatial mesh, \(b=\sqrt{\kappa\gamma}\), physical Gibbs period \(B\), and let \(c_*>0\) be a uniform upper bound of the actual coarse speed \(3.642\,\ell\sqrt{\gamma/\kappa}\). There is no added upper bound on \(B\) beyond the hypotheses of the cone estimate; it still requires \(B\ge4\sqrt{\kappa/\gamma}\), the declared volumes and \(\log b=o(1/\ell)\) in the spatial refinement. Keep the full gauge-invariant Hilbert space; let \(F,G\) be the two actual signed local cells with bounded microscopic support and center distance \(d\). Their connected Euclidean covariance \(K(\tau)\) is defined by the original weighted trace. Denote
\[
 a_n=B^{-1}\int_0^B e^{i\nu_n\tau}K(\tau)d\tau,\quad
 \nu_n=2\pi n/B,\qquad
 \|u\|_{B,2}^2=B^{-1}\int_0^B |u(\tau)|^2d\tau .
\]
Let \(\Pi_m\) retain \(|n|\le m\), including \(n=0\).

The [prior nonzero Matsubara screen](2026-12-12-wilson-nonzero-matsubara-screen.md) proves a full nonzero-harmonic cell-unit envelope at bounded B. That envelope cannot be multiplied by a diverging source normalization. The new use is to let the paid band begin at a controlled physical frequency, and bound its whole remainder in the period-normalized \(L^2\) norm. In particular a derivative at very high rank and any count bound on the heat trace are unnecessary.

## 2. Tail theorem

Choose the constants \(c_0,C>0\) in the balanced cone estimate. Put
\[
 T=\frac{(d-3\ell\log b/c_0)_+}{c_*},\qquad A=c_0c_*/\ell,\quad n\ne0 .
\]
The exact thermal response relation, with the sign convention and closure verified in the [prior proof](2026-12-12-wilson-nonzero-matsubara-screen.md), is
\[
 B a_n=i\,\operatorname{sgn}(n)
 \int_0^\infty e^{-|\nu_n|t}\,
 \operatorname{Tr}\rho_B[F(\operatorname{sgn}(n)t),G]\,dt .
\]
This is the [Kubo response relation](https://doi.org/10.1143/JPSJ.12.570) in the specified sign convention. The arithmetic–geometric mean bounds intermediate Euclidean Gibbs powers by \(p_i+p_j\), so finite endpoint second moments justify the Lehmann and integral exchanges. Equal-energy transitions vanish in \(n\ne0\) exactly, not by a cutoff; unequal transitions at arbitrarily high common energies are kept. The Gibbs expectation of the commutator is bounded by its balanced norm since \(\|\rho_B^{1/2}\|_2=1\). By the cone estimate it is at most \(C\min(1,e^{-A(T-t)})\). Split the Laplace integral at \(T/2\). For \(t\le T/2\) use \(e^{-AT/2}\) and for \(t\ge T/2\) use 1. Thus
\[
 |a_n|\le\frac{C}{2\pi |n|}\left(e^{-AT/2}+e^{-|\nu_n|T/2}\right).
 \tag{1}
\]
Parseval and the bound \(\sum_{n>m}n^{-2}\le2/(m+1)\), valid also at \(m=0\), give
\[
 \|(1-\Pi_m)K\|_{B,2}
 \le \frac{C'}{\sqrt{m+1}}\left(e^{-AT/2}+e^{-\nu_{m+1}T/2}\right).
 \tag{2}
\]
Proof uses Minkowski on the two terms, with the two signs explicitly covered; there are no sums over high common energies left to price. This bound is uniform in B in the underlying cone class and uses the *original* period in both the harmonic frequencies and normalization. For the unnormalized \(L^2(0,B)\) norm it must be multiplied by \(\sqrt B\). The estimate is not claimed pointwise in \(\tau\).

Consider polynomially normalized spatial linear combinations of these same cells, each pair across the two supports at \(d\ge d_0>0\), with product of coefficient \(\ell^1\) totals bounded by \(C_f\ell^{-P}\), \(P\ge0\). Linearity and triangle inequality give the same (2) with a factor \(C_f\ell^{-P}\). For small \(\ell\) take \(T_0=d_0/(2c_*)\le T\). For any \(N>0\), choose \(m=m_\ell\ge0\) with
\[
  2\pi(m+1)/B \ \ge\ 2(P+N)\log(1/\ell)/T_0 .
 \tag{3}
\]
Then the physically amplified high harmonic remainder is \(O(\ell^N)\) in the period-normalized norm and against any test with uniformly bounded \(\|\cdot\|_{B,2}\). In particular fixed polynomial multipliers on both original cells and ordinary spatial smears with positive support separation are allowed. At bounded positive B, only \(O(\log(1/\ell))\) harmonics per sign need remain. At growing B the *actual number* increases like \(B\log(1/\ell)\); this cannot be described as finite-rank control uniform in physical time. Eq. (3) is a sufficient budget, not a lower bound for the actual model. If \(B\) grows and a non-period-normalized target is wanted, price its \(\sqrt B\) explicitly. The exponential term \(e^{-AT_0/2}\) absorbs every fixed mesh power but not an arbitrary divergence in source normalization.

The theorem bounds the complete two-cell correlation tail and does not reset the cut configurations. For bounded purely magnetic action probes, the finite Wilson path integral can also be spatially cut at two complete separating slabs. When the marks lie strictly in disjoint interiors, locality gives exact conditional independence given the two seams at each discrete page. Hence the two-point correlator entirely represents covariance of the actual exterior-dependent means there, and equality of the correlators carries into the ordered time limit for those bounded marks. This is only a high-harmonic statement about that exterior covariance, not control of conditional low modes. For the full signed Hamiltonian cells the weighted trace estimate does not require any identification of individual conditional means for unbounded electric marks.

## 3. Exact obstruction at slow positive energy

One must not turn (2) into a bound on absolute low physical source weight. In a two-level physical comparison take \(H=\operatorname{diag}(0,\epsilon)\), \(F=G=\begin{pmatrix}0&1\\1&0\end{pmatrix}\), and the same original period B. There is no exact static Bohr block. The true forward weight at \(\epsilon\) is \(p_0=(1+e^{-B\epsilon})^{-1}\ge1/2\). Pairing the two Lehmann orders gives
\[
 B a_n=\frac{2\epsilon\tanh(B\epsilon/2)}{\epsilon^2+\nu_n^2},\qquad
 B a_0=\frac{2\tanh(B\epsilon/2)}{\epsilon}.
\]
For every nonzero n, \(0\le a_n\le \epsilon^2/\nu_n^2\); all nonzero coefficients converge uniformly to zero at fixed B and the full high-frequency tail goes to zero in \(L^2\). Yet \(a_0\to1\), and every positive inverse Bohr moment of the forward measure is at least \(\tfrac12\epsilon^{-r}\) for \(r>0\). This double suppression in the thermal response arises before invoking geometric locality or fitting a spectral approximation. It is not a derivation of the mapping to the calibrated Yang–Mills variable \(s\).

A commuting scalar nearest-neighbor Ising ring independently rules out an inference about retained exterior means: at inverse temperature B, add no field, let \(t=\tanh(BJ)\); on a ring of N sites its exact two-point function at r is \((t^r+t^{N-r})/(1+t^N)\). This follows from the two eigenvalues of the two-by-two transfer, or from the two paths in the even high-temperature expansion. Two separating cuts make the covariance entirely exterior. For \(J\) varying so that \(t=e^{-\ell/\xi}\) at fixed physical \(\xi\), the correlation stays positive at fixed physical separation with original period B, while *every* nonzero Matsubara mode is exactly zero. This is a logical negative control, not an assertion that the Wilson law is an Ising law.

The transverse Maxwell test from the earlier study survives (2): the nonzero magnetic harmonics have Yukawa kernels with their derivative tensors, while the static harmonic can be massless. Adding many independent gapped spectator cells changes the partition function but exactly cancels in all these normalized comparisons; global heat trace control is not needed. The result uses the actual interaction at arbitrary coherent curvature through the cone estimate, without absolute rare clipping, perimeter normalization, sign positivity or replacing the thermal distribution. But it does not control correlated low-mode means, hidden low positive transitions, or logarithmically softened inverse-moment failures. In a gapless log-soft measure, a response weight carrying two extra positive powers of frequency can be integrable even when the specified inverse weight fails.

**Next mathematical target.** Retain \(n=0\) and all slowly varying physical harmonics, and seek an *original-coupling* source-weighted upper for the resulting two-seam static response or a positive near-zero window. Do not count this high-tail budget as progress on the inverse-5/2 moment itself. Neither the continuum stress normalization mapping, physical null exclusion, nor dense common mass threshold is established.

[Independent finite algebra and adverse-control fixture](verify-wilson-normalized-matsubara-tail.mjs) checks the Laplace estimate at resonance, the Parseval tail bound, low positive transitions and the exact long-distance commuting exterior control. The mathematical theorem is above; fixtures do not constitute external review.
