# Conditional information across a quotient shell in the actual Wilson law

**Scope:** finite dyadic isotropic SU(2) Wilson law, with the geometric and parameter hypotheses of the [shell coupling](./2026-12-01-quotient-shell-approximate-markov.md). This upgrades the decoupling of the entire conditional joint distribution from total variation to conditional mutual information. It does not bound propagation through the observed continuous shell.

Use the same partition of links L,S,R. Let A be faces using L, H be the faces outside A adjacent to A in the shared-cube face graph, and let N_L count faces using both L and S (N_R likewise). For width w and tau=400(2 sqrt(q_beta))^(1/6)<1 as previously defined,

    I(Q_L : Q_R | Q_S)
      <= [1+4 beta min(N_L,N_R)] min(1, |H| tau^w/400).

Use natural logarithms. For regular cubical separators the prefactors scale with the interface area, not the torus volume.

**Sharper TV by surface roots.** In the original swap coupling, a bad component meeting A has a path reaching face distance w from A, either to the outer interface or because it cannot fit in the prescribed contractible box. Take the portion after its last visit to A before first reaching distance w, and keep the first w distinct faces (use a simple path). Its root is in H rather than just any torus face. The faces see only shared shell quotient data. Reference-center disagreements therefore give negative physical witnesses in the same two true Wilson marginals. The original [chessboard and Cauchy–Schwarz bound](./2026-12-01-periodic-center-replica-cancellation.md) and counting yield E TV <= min(1, |H| tau^w/400).

**A finite likelihood cap.** Condition on Q_S and the individual link signs on S relative to a fixed section. The full side variables are then exactly independent: the Wilson weight has no face reading links from both sides. Changing those shell signs with Q_S fixed changes the inner action only on the N_L mixed faces, each exponent change at most 2 beta. Integrating inner signs leaves an unnormalized ratio bounded by exp(plus or minus 2 beta N_L); normalization gives exp(plus or minus 4 beta N_L). A ratio bound of this form between every pair of side kernels also holds between any mixtures of those kernels, by comparing all pairs and averaging. In particular Law(Q_L|Q_S,Q_R) and Law(Q_L|Q_S) are such mixtures. By the corresponding outer argument the density ratio of the conditional joint to conditional product is capped by M=exp(4 beta min(N_L,N_R)).

For density ratio r<=M, f(r)=r log r-r+1 is at most log(M)(r-1) where r>=1 (integrate f'=log r), and is at most 1-r elsewhere. Integrating yields D_KL<=(1+log M) TV since both positive and negative probability variations equal TV. Averaging over the actual Q_S proves the bound. A separate 200-fixture finite mixture check with unequal kernels and weights confirmed the direction of the likelihood and TV–KL inequalities; the largest observed ratio to the latter bound was .558.

**Compression criterion and limit.** At logarithmic beta growth fixed finitely many lattice layers suffice for any prescribed cutoff power on regular polynomial-size interfaces. For a measured shell statistic T=f(Q_S), the chain rule gives

    I(Q_L:Q_R | T) = I(Q_L:Q_R | Q_S)
       + I(Q_L:Q_S | T) - I(Q_L:Q_S | Q_R,T),

or the upper bound by its first two terms (also switch L and R). These finite-regulator information terms are finite by bounded conditional densities at finite beta. The first term is now controlled. The loss of information about either side in a candidate summary is sufficient as a next controlled test, but not necessary because the last term can subtract it. Even exact Markovity with the full shell permits massless propagation. No physical contraction or gap has been shown.