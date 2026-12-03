# Actual cyclic neutral networks factor conditionally after integrating their long corridors

December 2, 2026 UTC. This extends the [actual thin-chain neutral estimate](2026-12-02-actual-wilson-neutral-thin-bottleneck-covariance.md) to many interacting junctions and active cycles, with no conditioning on intervening junctions. At fixed physical scale the complete conditional joint law at these junctions becomes a product up to a relative cutoff-small error. It does **not** pay the covariance of the joint means over the ambient Wilson exterior.

## A genuine non-tree active Wilson graph

Take an ordinary four-dimensional periodic bare page, a fixed direction d, and select positive d-links with bases at one fixed d-coordinate and transverse coordinates on a fine subdivision of a three-dimensional periodic grid. For each transverse axis choose cyclic grid gaps in [M,2M], M>=3. One can do this on every sufficiently large native side n by distributing the remainder of division by M among floor(n/M) gaps; no extra page divisibility is needed. The active anchors are grid junctions and all fine sites along their coordinate corridors. Away from a junction an anchor is interior to exactly one corridor: at most one of its transverse coordinates is off the junction grid. Adjacent interior sites cannot jump to a different corridor through a chord, because at least two coordinate changes would then be necessary. Thus the induced nearest-neighbor active graph is exactly a subdivision of the periodic coarse grid, with many genuine loops and multiple paths between regions.

Two active d-links share a Wilson face exactly when their anchors are neighboring in a transverse direction, in which case there is precisely one such face. Other Wilson terms are unary in the active variables or exterior-only. This follows from the opposite parallel edges of an ordinary face, not from substituting a graph spin model for the true conditional law. Fix the entire inactive exterior. All action factors with active variables are retained. In particular the inactive side links in the original compact faces are arbitrary, not small or commuting. The same construction can be placed on multiple d-coordinate slices (no face sees d-links from two such slices); or one can absorb a bounded microscopic neighborhood into each junction to fit a neutral probe, keeping true corridors with M−O(1) single-face steps. All claims require the literal induced graph and no unaccounted interior contacts between corridors. A positive physical cut tilt works only if it leaves the chosen active conditional laws unmodified.

## Integrating whole corridors before paying the multiple paths

For a positive kernel A(x,y), write its projective diameter as the largest absolute four-point log cross ratio

    chi(A)=sup_(x,x',y,y') |log [A(x,y) A(x',y')/(A(x,y') A(x',y))]|.

Each single-face kernel has chi<=4 beta. Multiplying by either endpoint unary factor does not change chi. To control composition, for f,g positive interpolate f_t=g exp(t log(f/g)). The derivative of log(A f_t)(x) is the conditional row mean of log(f/g), with the true positive message f_t. Two such rows have TV distance at most tanh(beta) for a single-face kernel by the [sharp likelihood-ratio argument](2026-12-02-actual-wilson-neutral-thin-bottleneck-covariance.md). Taking the difference of the two derivatives and integrating gives

    osc_x log[(A f)/(A g)] <= tanh(beta) osc_y log(f/g).

It holds for arbitrary positive unary densities, even if they vary rapidly and adversely with beta and the initial exterior. Starting with two last-endpoint columns of one genuine face gives initial oscillation at most 4 beta. Repeating the inequality proves that the exact integrated kernel G_e of a corridor with m_e steps satisfies

    chi(G_e) <= 4 beta tanh(beta)^(m_e−1)
             <= 4 beta exp(−c (m_e−1) exp(−2 beta)).

The interior active links in distinct corridors are conditionally independent given all junctions, so they can all be integrated simultaneously. Cascades of alternative periodic paths are **retained** in the resulting junction interaction graph, rather than dropped from the measure.

## Conditional relative independence of the entire junction network

At each corridor let u_e(x)=int G_e(x,y)dH_y, v_e(y)=int G_e(x,y)dH_x and z_e=int G_e dH_x dH_y, in product Haar on the endpoint variables. Integrating the cross-ratio inequalities over x',y' gives pointwise

    exp(−chi_e) <= G_e(x,y) / [u_e(x)v_e(y)/z_e] <= exp(chi_e).

These Haar endpoint marginals transform covariantly with gauge coordinates. Absorb the factors u_e,v_e into the actual unary junction weights. Let Q_E be the resulting independent junction product law at exterior E, with each factor normalized; let P_E be the true law of **all** junctions after integrating the actual interiors. Since every corridor factor is compared relatively for the same endpoints, their ratios multiply even on a cyclic junction graph. Normalizing incurs at most one more sum:

    exp(−2 Sigma) <= dP_E/dQ_E <= exp(2 Sigma),  Sigma=sum_corridors chi_e.

No area-sized comparison of raw Wilson densities was used. The bound is uniform in the exterior and hence applies under every normalized positive tilt measurable there. For any two bounded probes on disjoint junction sets, with arbitrary fixed exterior arguments and in particular gauge-invariant neutral Wilson-loop probes, conditional covariance is at most C ||F||∞||G||∞(exp(2 Sigma)−1). The inequality follows by comparing the product and both singleton means to Q_E, where the true junction sets are independent. In particular it covers multi-cycle clusters supported at combinations of retained junctions. If an observable also uses a fixed number of near-junction active links, include them in its junction block before applying the same argument.

Use the [pinned SU(2) weak-coupling slope](2026-12-02-actual-wilson-neutral-thin-bottleneck-covariance.md), beta/log(1/a)→s=11/(3 pi²), 2s<1. Take M of order a^(gamma−1) with 0<gamma<1−2s. At a fixed physical page the number of corridors is polynomial in 1/a, whereas each chi is smaller than every cutoff power; thus Sigma is smaller than every cutoff power. The cell spacing a M tends to zero in physical units. This conditional approximation pays any polynomial physical source envelopes in a fixed allowed geometry, and includes a growing number of interacting loops. It is not the coarse stopped Gibbs law for arbitrary block predictors.

## The remaining latent exterior variables are local, not weakly coupled by this proof

The approximate product itself can be made local in the exterior. In u_e(x) the contribution beyond a corridor prefix can be seen as an arbitrary positive terminal message driving that prefix. For any two such messages the log oscillation of their first images under a single face is at most 4 beta (average the pointwise ratio of two positive rows between its extrema). After k−1 more true single-face steps it is at most 4 beta tanh(beta)^(k−1). Thus replace the remote suffix message by bare Haar termination after k about M/3 steps, retaining its actual nearby factors. The ratio of the resulting unary to the original unary, up to an x-independent constant, has bounds exp(±chi_k). Reverse the construction for v_e. Junction normalization removes those constants, and the resulting product law of **localized** unary functions remains a relative cutoff-small approximation by the same summed argument. Its dependence on exterior data from each corridor is only at a shrinking physical distance O(a M) from the pertinent junction. Adjacent actual plaquette exterior supports add only their bounded microscopic padding.

This gives, for probe pairs of the stated geometry under full mu or a qualified positive cut tilt, an error smaller than every cutoff power upon replacing their covariance by the covariance of their localized exterior-conditioned means against the **actual** exterior marginal. The latter is not a product law; it contains the pre-existing neutral cycle interactions and all missing external couplings. The active graph occupies a vanishing fraction of transverse sites (order M^-2 per d slice), even though it contains many cycles. We have not controlled correlations of those outside variables, the full dense ambient network, the complete D1 trace source or its missing moment. The next decisive step must attack that remaining local exterior covariance, not refine decay on these already-paid corridors. Independent internal review and [28,250 true cyclic-geometry and likelihood checks](2026-12-02-verify-cyclic-neutral-network-product-bound.mjs); not formal certification or a mass-gap argument.
