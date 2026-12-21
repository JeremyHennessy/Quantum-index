# Actual compact Wilson rest source: an extensive obstruction to affine-energy commutator subtraction

December 21 UTC · Track A C/D1 · true continuous-time compact SU(2) Hamiltonian, original gauge-invariant Hilbert space, no dilute ensemble. The obstruction concerns a global bounded-remainder commutator ansatz. It does not prohibit exact subtraction of the full stationary compression, nor by itself imply nonzero positive shell weight.

## Setting and result

Use an even three-dimensional periodic spatial cube of side \(L\ge4\), \(V=L^3\), \(N_p=3V\), full compact link rotors, and the physical Gauss subspace. Let
\[
 K=-\sum_e\Delta_e,\qquad W=\sum_p(1-\chi_{1/2}(U_p)/2),\qquad H=aK+\kappa W,\qquad S=\kappa W-aK.
\]
Here \(a,\kappa>0\), the fundamental one-link negative-Laplacian eigenvalue is \(\mu>0\), and the scalar rest normalization proceeds by dividing \(S\) by \(\sqrt V\) when needed. We use the usual electric-plus-magnetic [Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395); \(S=\partial_{\log\kappa}H\) on \(a=(2\kappa)^{-1}\), but no coupling derivative of the heat period is taken here.

Suppose that throughout a full physical energy eigenbasis one can write the diagonal of \(S-cH-dI\) as the diagonal of any exact commutator with \(H\) plus an error of magnitude at most \(r\). For example this condition holds for \(S=cH+dI+i[H,A]+R\) on the spectral core when \(A\) is symmetric there and \(R\) is a bounded self-adjoint remainder of norm at most \(r\). No assumptions on the off-diagonal of \(A\) are needed: its commutator has exactly zero diagonal. Then necessarily
\[
 c=-1,\qquad
 r\ \ge\ \frac V4\ J(a,\kappa),\qquad
 J(a,\kappa)=\frac{\sqrt{(4a\mu)^2+\kappa^2}-4a\mu}{2}.
\]
Thus the same claim for \(S/\sqrt V\) has remainder at least \(\sqrt V\,J/4\) (and forces \(c=-1/\sqrt V\) against unscaled \(H\)). This is already a nonzero bound just on diagonal discrepancies, independently of attempts to construct a differential or quasi-local commutator. It holds for all positive couplings at a fixed spatial regulator. A diagonal residual of this magnitude can still carry zero positive-frequency weight.

## Hot trace without a heat-kernel asymptotic or an auxiliary gauge sector

Every physical \(e^{-BtH}\) at fixed positive parameters is trace class for positive time, by the compact ambient Laplacian and bounded \(W\); equivalently write period \(B>0\) and \(e^{-BH}\). At each \(B\), average the proposed diagonal relation in its actual Gibbs state. Since \(S=2\kappa W-H\), \(|2\kappa\langle W\rangle_B-(1+c)\langle H\rangle_B-d|\le r\). The physical subspace has infinitely many eigenvalues (already characters of increasing spin around one plaquette give infinite orthogonal vectors), its compact resolvent restricts from the ambient compact operator, and \(\langle H\rangle_B\to\infty\) as \(B\downarrow0\). Indeed the partition function diverges monotonically and the finite-rank weight below any prescribed energy tends to zero, so the expectation tends to infinity. Since \(W\) is bounded at fixed volume, this forces \(c=-1\).

At \(\kappa=0\), reflection of a single link by \(-I\) is unitary on the physical space, commutes with \(K\), and flips the normalized plaquette trace whenever its link appears once. Every plaquette has four distinct links. The free Gibbs expectation of \(W\) is therefore **exactly \(N_p\) at all \(B>0\)**. At fixed \(B\), differentiate the bounded-\(W\) Gibbs expectation under \(aK+gW\), \(0\le g\le\kappa\), using the same Duhamel covariance as in the [coupling average](2026-12-17-wilson-fixed-period-coupling-susceptibility.md). The Kubo norm is bounded by the ordinary variance, using the logarithmic mean of two Gibbs weights bounded by their arithmetic mean; the normalized derivative has absolute value at most \(B\|W\|^2\). Thus \(\lim_{B\downarrow0}\langle W\rangle_B=N_p\) for the actual coupled theory, without assuming anything about the order of the volume and hot limits. No assertion uniform in \(B\) as \(V\to\infty\) is needed.

## A physical, volume-extensive variational debit at the other end

Choose the \(M=V/4\) plaquettes in the spatial \(1,2\) plane at even \(x_1,x_2\), for all \(x_3\). Their link sets are disjoint. Each unselected plaquette meets any individual selected plaquette in at most one link: for parallel co-planar elementary squares a distinct square shares at most one edge on this \(L\ge4\) torus, and for perpendicular squares their plane intersection is a common line with at most one common elementary edge. Periodic boundary identifications at \(L\ge4\) do not create repeated edges. The fixture checks the incidences independently.

On one selected plaquette, the normalized Haar-orthonormal basis \(1,\chi_{1/2}(U_p)\) has kinetic eigenvalues \(0,4\mu\). For the plaquette potential alone the diagonal entries are both \(1\) and the off-diagonal entries \(-1/2\): the four-link Haar product gives Haar holonomy, so \(\int\chi=0,\int\chi^2=1,\int\chi^3=0\) by center parity and character orthogonality. The ground vector in this two-dimensional span lowers the variational block from \(\kappa\) to \(\kappa-J\), as follows by diagonalizing
\[
 \begin{pmatrix}\kappa&-\kappa/2\\-\kappa/2&\kappa+4a\mu\end{pmatrix}.
\]
Take the product of these trial functions on all selected plaquettes, constant on untouched links. Each factor is gauge invariant, so the product is in the **same** physical subspace. The squared amplitude is a product over disjoint link blocks. Each one-link marginal of a block is exactly Haar, by integrating over the other three links, which makes the expectation of the function of that fixed link independent of it. An unselected face uses at most one link per selected block; hence its four link marginal is product Haar and its magnetic expectation is exactly \(1\). The trial expectation on the full actual \(H\), including all unselected plaquettes, is exactly \(\kappa N_p-MJ\); no surrounding fields were frozen and no crossings removed from the dynamics.

For any actual ground state in that sector, \(K\ge0\) gives
\[
  \kappa\langle W\rangle_{\rm vac}\le E_0 \le \kappa N_p -MJ .
\]
This bounds the cold Gibbs limit as well, including a possible ground eigenspace. In the diagonal identity with \(c=-1\), the hot test requires \(d\) within \(r\) of \(2\kappa N_p\); the cold test puts \(d\) within \(r\) of \(2\kappa\langle W\rangle_{\rm vac}\). Their difference is at least \(2MJ\), proving the stated necessary debit.

## What this changes

At weak Hamiltonian coupling units \(a=(2\kappa)^{-1}\), \(J\sim\kappa/2\). Even the intensive source normalized by \(V\) cannot universally be made a commutator with a small bounded remainder using a scalar energy subtraction alone. This does **not** refute subtracting the exact block diagonal of \(S\): that subtraction changes no positive-frequency spectral weight, and plateaux are already removed in several current tests. This test also leaves open weighted boundedness on genuinely positive bands, form errors for a fixed Gibbs period, signed non-Abelian cancellations, and any isotropic continuum conclusion. The practical pivot is not to force a global virial representation; it is to estimate the off-diagonal remainder on the actual near-degenerate thermal bands, with its source normalization intact.

[Verification fixture](verify-wilson-affine-energy-commutator-debit-2026-12-21.mjs): 122,434 combinatorial and small transcendental arithmetic checks on disjoint plaquette incidences, fundamental character moments via the \(SU(2)\) tensor recursion, and the variational energy via an explicit Rayleigh vector. They are supporting checks, not a physical simulation or a proof of any infinite-regulator limit.
