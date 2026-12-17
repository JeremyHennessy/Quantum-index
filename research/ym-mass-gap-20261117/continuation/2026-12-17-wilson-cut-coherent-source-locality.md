# A fixed high-label cut costs only \(O(V^{-1/2})\) in the full normalized Wilson source

December 17 UTC · Track A C/D1 · finite lattice, fixed spatial cutoff, fixed finite cut, original compact SU(2) Wilson Hamiltonian. Uses the [actual cut floor](2026-12-17-wilson-low-band-cut-label-tail.md). Unlike the [previous pairwise estimate](2026-12-17-wilson-cut-remote-source-overlap.md), this comparison uses **one isometric embedding for all true low-band states** and sums the actual coherent source before taking its norm. It is an absolute error bound for deleting a fixed cut, not an upper bound on the surviving physical signal.

## 1. A single bounded dressing for the whole physical band

Use \(H=a(-\Delta)+\kappa W\) with \(a=(2\kappa)^{-1}\). Choose a nonempty fixed link set \(S\). Put \(P=1_{\max_{e\in S}N_e<q}\), \(Q=I-P\), \(H_0=PHP+QHQ\), \(D=QHQ\), \(C=QHP\). These are defined first on the full product Hilbert space and preserve the Gauss space. \(H_0-H=-(C+C^*)\) is a bounded interaction supported on \(S\) and its incident plaquettes (support denoted \(X\)); outside \(X\) the original dynamics is unchanged. The kinetic operator commutes with both sectors. The actual exterior floor implies a uniform separation \(D-E\ge dQ\) for \(E\in[E_0,E_0+\Lambda]\), with \(d=a q(q+2)/K-b_S-\Lambda\) as in the prior report. This is a **separation of the deleted block**, not an assumption about a physical gap. Hold \(S,\kappa,\Lambda\) fixed and take \(q\) large enough for the conditions below, independent of spatial volume.

Choose a fixed smooth real odd \(g\), zero on \([-1/2,1/2]\), equal to \(1/x\) for \(|x|\ge1\); write \(g_d(x)=g(x/d)/d=\int f_d(t)e^{itx}dt\). The inverse Fourier function \(f_d(t)=f_1(dt)\) is \(L^1\) with every absolute time moment finite: \(g\) and all derivatives are in \(L^2\), so Plancherel and weighted Cauchy–Schwarz apply. Thus \(\|f_d\|_1=c_g/d\). Set
\[
 A=-\int f_d(t)e^{itH_0}C e^{-itH}\,dt,\qquad
 \rho=c_g\|C\|/d<1.
\]
Strong integration suffices with the indicated uniform norm majorant. Range lies in \(Q\). For each exact physical eigenvector \(\psi\) of energy \(E\) in the actual band,
\[
 A\psi=-g_d(D-E)C\psi=-(D-E)^{-1}C P\psi=Q\psi .
\]
The second equality uses the whole spectrum of \(D-E\), not a truncated auxiliary basis. Extend by linearity to the whole band (finite spatial volume and compact resolvent). Set \(K=(I-AQ)^{-1}AP\) on the ambient space by the norm convergent Neumann series. Then \(K=QKP\), \(\|K\|\le\rho/(1-\rho)\) and \(Q\psi=K P\psi\) for every band vector. This yields a common metric \(G=I+K^*K\) and an isometry \(U=(P+K)G^{-1/2}P:P\mathcal H\to \mathcal H\) onto the graph, containing the exact band. The true \(\psi\) is represented by \(G^{1/2}P\psi=U^*\psi\). Transporting the band by this isometry keeps all its energies and multiplicities exactly. No effective spectral claim is made off that band.

## 2. Why the distant correction is summable

The essential point is to filter a **pair of evolutions**, not the raw resolvent of the deleted block. For a bounded operator \(B\) supported on a plaquette disjoint from \(X\), use \(e^{itH_0}C e^{-itH}=\tau^{H_0}_t(C)\,W_t\) with \(W_t=e^{itH_0}e^{-itH}\). The cocycle solves \(W'_t=i\tau^{H_0}_t(H_0-H)W_t\), as a bounded perturbation. Its commutator with \(B\) is bounded by integrating \(\|[\tau^{H_0}_s(H_0-H),B]\|\) from zero to \(|t|\), with no exponential-in-volume norm. For the finite-range Wilson interactions and this one bounded term on \(X\), apply the [Lieb–Robinson bound with unbounded on-site terms](https://arxiv.org/abs/1810.02428), §3: each link kinetic Laplacian is on-site, every magnetic term is bounded, and for fixed finite \(X\) the added interaction has uniformly bounded weighted interaction norm. Use graph distance \(r=\mathrm{dist}(X,\operatorname{supp}B)\), including the actual periodic metric. For \(|t|\le r/(2v)\) (enlarge \(v>0\) if needed), both commutators are bounded by a constant times \(\|B\|(1+|t|)e^{-\mu r/2}\). For longer times use the norm bound on the unitary product rather than integrating a growing light cone. Since \(f_d\) has moments of all orders, for each fixed \(n\)
\[
 \|[A,B]\|\le C_n\|B\|(1+r)^{-n}.
\]
All constants may depend on \(S\), its diameter, \(\kappa,q,\Lambda,d,n\), not on total volume. This is a filtered local perturbation argument akin to the filter and cocycle tools of [Bachmann–Michalakis–Nachtergaele–Sims](https://arxiv.org/abs/1102.0842), not a claim of priority for the general technique; no interpolating physical gap or ground-state spectral-flow unitary is assumed.

For remote \(B\), \([P,B]=[Q,B]=0\). Commuting \(B\) through the Neumann inverse gives the same summable estimate for \([K,B]\), with constants enlarged by \((1-\rho)^{-1}\) and \((1-\rho)^{-2}\). Use self-adjoint \(B\) or handle real/imaginary parts separately to control \([K^*,B]\). The positive resolvent identity for \(G^{-1/2}\) and \(G\ge I\) give \(\|[G^{-1/2},B]\|\le\tfrac12\|[G,B]\|\) by integrating \(\pi^{-1}t^{-1/2}(1+t)^{-2}\). Therefore
\[
 \|U^*BU-PBP\|_{P\mathcal H}\le\|BU-UB\|\le C'_n\|B\|(1+r)^{-n}.
\]
The first inequality uses exactly \(U^*U=P\); here the second \(B\) in \(UB\) acts on \(P\mathcal H\), which is legitimate for the remote mark. For the finitely many nearby plaquettes use \(2\|B\|\). This replaces the pair-dependent overlap in the prior report by isometric normalization and a single uniformly summable correction.

## 3. Consequence for the actual coherent rest mark

With \(M=(2\kappa/\sqrt V)\sum_p(1-\operatorname{Re}U_p)\) in the prior convention, the number of plaquettes at distance \(\le r\) from fixed \(X\) is bounded by \(C_X(1+r)^3\) uniformly on the three-torus. For instance \(n\ge5\) suffices using the ball bound per shell. Thus
\[
 \|U^* M U-PMP\|_{P\mathcal H}\le C_{S,\kappa,q,\Lambda}/\sqrt V .
\]
No statistical independence or generic sign of exterior-conditioned covariance was used. Centering by any common scalar leaves the estimate unchanged; centering each observable by its corresponding transported vacuum costs at most twice the bound. For any measurable frequency window from the vacuum lying in the retained exact band, the two projected amplitude norms differ by at most this error when using the **transported true band projector**, not the spectrum of \(PHP\). This is a volume-uniform operator comparison including arbitrarily close retained energies; it does not establish a uniform error after inverse frequency weighting.

## 4. Independent check, controls and remaining debt

A separate exact modular fixture verifies the one-operator graph identity against 1,530 explicit noncommuting three-level spectra (18,459 assertions, including exact transported inner products and genuinely separated discarded levels). It also verifies the norm cancellation on an independent remote spectator: if a cut factor is in its same dressed state on both sides, a remote flip still has unit strength for any positive spectator transition frequency. Thus the result is compatible with a gapped extensive array, with neutral gapless spectator modes and with soft spectral counterexamples. It does not suppress the unchanged retained dynamics.

This closes the fixed-cut coherent *deletion error* in the rest-source norm, upgrading the previous local pairwise result. The proof has not bounded the overlap-completed source itself, all common high thermal energies, an increasing density of cuts, or the constants along the physical continuum path. Magnetic sign cycles are not removed by the bounded filter; the true dynamics remains in it. Maxwell, logarithmically improved gapless tails, hidden states and source-normalization/rare-event controls still preclude a gap inference. Do not expand a fixed-cut estimate into simultaneous extensive deletion by assuming uniform constants or independent errors. Pivot to a genuine connected bound for the remaining original-law source (or a proven multicut cancellation), rather than repeating single-cut estimates. No scalar inverse moment, positive threshold, continuum existence or mass-gap proof.
