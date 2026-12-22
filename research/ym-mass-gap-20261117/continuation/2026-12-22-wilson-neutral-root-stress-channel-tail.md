# Fourth-order signed Wilson stress has short crossed-spin range before root mixing

December 22 UTC · A2/C/D1 · original compact SU(2) periodic spatial Hamiltonian, ordered time, fixed regulator and a fixed high equal carrier n. Follow the [actual quadratic root windows](2026-12-22-wilson-neutral-root-quadratic-spectrum.md), retaining the parent full continued shell and no cuts on common thermal energies inside it.

**Result.** The actual fourth-order coefficient connecting root states with crossed pair spin \(L\) changes that spin by at most two. Diagonalizing the true quadratic interaction spreads these channels, but for \(L,L'\ge4\) the first quartic term of the **unmarked** stress between their spectrally projected root vectors pays an explicit geometric factor in \(|L-L'|\) after factoring the norm of the fourth-order coefficient. This pays off-diagonal tails between those root-supported vectors, not arbitrary vectors in their windows, local neighbors, all Gibbs spectral weight, or the continuum.

## 1. Tensor rank on the original partial star

In the analytic parallel frame of the full kinetic-energy cluster, write \(A(g)=E+g^2 A_2+g^4 A_4+\cdots\) on W; use the [parent path and center selection](2026-12-22-wilson-marked-neutral-frequency.md) through order five. Every term contributing to \(A_4\) between W endpoints is a product of four fundamental face multiplications and functions of \(K\), including the kinetic-shell projection, by the resolvent/parallel-frame expansion. To use partial rotations, first formulate this expansion on the full ungauged finite-lattice Hilbert space and then restrict at the endpoints to physical vectors. The full \(K,V\), resolvent, and frame commute with Gauss; their restriction is exactly the physical construction. In particular one has not inserted a physical projector into a product of individual tensor components that need not be physical.

Rotate simultaneously the two selected outgoing root links \(a,d'\), just at their root endpoints. All \(K\)-factors commute with this rotation. A fundamental face containing neither selected root link has rank zero. A face containing both is invariant by trace-conjugation at that root and also has rank zero. A face containing exactly one transforms as a fundamental tensor in its one exposed root spinor index, hence rank \(1/2\), with possible spectator multiplicities. By ordinary tensor multiplication the rank of a four-face word is at most two. The [Clebsch–Gordan triangle rule](https://dlmf.nist.gov/34.2) then gives \((A_4)_{LL'}=0\) if \(|L-L'|>2\), where \(L\) is the crossed-pair spin, not an electric energy or a phase-space coordinate. The same argument is unaffected by kinetic resolvent signs, noncommuting faces or spatially disconnected words. This is exact on W and is not a replacement of the actual fourth-order coefficient.

## 2. Rotation into the true quadratic channels

Use the shift/sign convention \(F=b_D C_{\rm crossed}+a_D C_{\mathrm{original}}\) of the [quadratic spectrum](2026-12-22-wilson-neutral-root-quadratic-spectrum.md). Relative to crossed rotations \(C_{\rm original}\) has only scalar and rank-one components (the single \(\mathbf J_a\) entering \(\mathbf J_a\cdot\mathbf J_b\) transforms as a vector). Thus \(a_D C_{\rm original}\) is tridiagonal in the crossed basis. Let \(\mu_L=b_D L(L+1)\), \(\delta=a_D nD\), and let \(u_L\) be the unit eigenvector of F with eigenvalue \(\lambda_L\in[\mu_L,\mu_L+\delta]\). For \(L\ge4\), on the orthogonal complement of the L-th crossed line the diagonal resolvent at \(\lambda_L\) has norm at most \(1/(2b_D L-\delta)\). Multiplying by the tridiagonal part costs
\[
 q_L=\frac{\delta}{2b_D L-\delta}<\frac{3}{2L-3}\le\frac35.
\]
Project the eigenvector equation onto this complement and solve by Neumann series. Its source is supported within one step of L, with preconditioned norm at most \(q_L|\langle L,u_L\rangle|\). Each successive factor expands support by at most one step. Therefore the norm of \(u_L\) outside radius r from L is at most \(q_L^{r+1}/(1-q_L)\), for \(r\ge0\). For a pair separated by \(d=|L-L'|\ge3\), put \(r=\lfloor(d-3)/2\rfloor\). The two truncated vectors cannot couple under the rank-two band of \(A_4\). Thus
\[
 |\langle u_L,A_4u_{L'}\rangle|\le\|A_4|_W\|
       \left[\frac{q_L^{r+1}}{1-q_L}+\frac{q_{L'}^{r+1}}{1-q_{L'}}\right].
\]
The bound is relative to the actual unrestricted coefficient norm; no uniform estimate on that norm is assumed.

## 3. Carry the coefficient to the actual signed stress without inserting a root mark

For small nonzero g the compressed W block divided by \(g^2\), after subtracting E, is \(A_2|_W+g^2 A_4|_W+O(g^4)\). The simple quadratic roots give unit eigenvectors \(v_L(g)=u_L+O(g^2)\) with phase choice (ordinary finite-dimensional separated perturbation theory). In the **whole** cluster their residual is \(O(g^6)\) because off-W coefficients through order five vanish. Choose disjoint true energy windows containing each compressed eigenvalue and extending a constant times \(g^2\) on either side, at the fixed regulator/label. Project \(v_L(g)\) to its window and normalize, obtaining \(w_L(g)=v_L(g)+O(g^4)\) by the residual estimate. Other full eigenstates are allowed inside each window.

The original signed source in this parallel frame is \((2g A'-A)/\sqrt N\). For distinct windows one may subtract the affine function \(3A-4EI\) **before** taking off-diagonal matrix elements; these vanish exactly between disjoint spectral windows of A. The remaining operator is \(J=2gA'-4(A-EI)\): on W it is \(4g^4 A_4+O(g^6)\), and on the full finite cluster its norm is \(O(g)\). Thus the difference incurred in replacing \(w_L,w_{L'}\) by \(v_L,v_{L'}\) is at most \(O(g^5)\), and the true window-vector stress entry is
\[
 \langle w_L,S w_{L'}\rangle=
 (4g^4/\sqrt N)\langle u_L,A_4u_{L'}\rangle+O_{N,n}(g^5).
\]
Only two actual vectors inside disjoint true spectral windows were tested; this is not a bound for the Hilbert–Schmidt sum on the full two-window rectangle. It does not find a nonzero local-rank coefficient or determine whether the neighboring channels have a symmetry cancellation. Small \(|L-L'|\) and low spins are precisely the uncovered channels. Do not trade the spin-distance factor for distance in energy or physical position. The Maxwell, thermal near-tie and hidden-state falsifiers remain compatible. [Fixture](verify-wilson-neutral-root-stress-channel-tail-2026-12-22.mjs) replays elementary support and distance checks, not peer review.