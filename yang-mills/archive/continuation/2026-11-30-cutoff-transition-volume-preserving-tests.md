# Volume-preserving tests across the SU(2) cutoff transition

Research only. This constructs exact restricted test flows for the actual one-step nonlinear cutoff map, including its transition and maximum ties. Unlike the [plateau compensation](2026-11-30-cutoff-fibre-corrected-score.md), these directions need no divergence correction, at the cost of preserving all fourteen scalar path distances separately. They do not in general span the full coarse fibre, and can vanish on degenerate configurations. No curvature, gap, uniqueness, priority, or continuum conclusion follows.

## A closed-form construction

Use the eight-private-link coordinates and two families h_a,k_a from the [plateau note](2026-11-30-cutoff-fibre-corrected-score.md), based on the [cutoff construction and Lemma 12.47](https://hexagonmath.org/pdf/2610.00341v5). Fix the exterior, let M=SU(2)^8 have dimension 24, and write d_1,...,d_14 for the squared Frobenius distances to identity of those two families. They are smooth globally. The cutoff value chi is a continuous function of these d_j, and constant near the all-small end. Choose a globally smooth Lie-algebra log extension equal to principal log on the closed distance-one ball and supported away from the cut at minus identity, using a scalar smooth bump. For a fixed real kappa in [0,1] define C_kappa to be g times the exponential of kappa times the mean of the extended logs (two remaining contributions zero). At kappa=chi(d), this gives the original coarse map on all configurations: the logs are unmodified when chi is nonzero and irrelevant when chi is zero.

Let omega be product Haar volume on M and eta Haar volume on SU(2), using orientations. For any six globally smooth real tests H_1,...,H_6, define V_kappa by
     
    contraction(V_kappa, omega)
      = dd_1 wedge ... wedge dd_14 wedge C_kappa^*(eta)
        wedge dH_1 wedge ... wedge dH_6 .
     
The right side is a closed 23-form: all scalar differentials are closed, and eta is top-degree on its target. Therefore div_omega V_kappa=0. Wherever it does not vanish, the first fourteen differentials and the three output directions are independent, and wedge multiplication by any of them is zero. Equivalently V_kappa annihilates all d_j and DC_kappa(V_kappa)=0. At rank failures the field is zero, so the same identities hold everywhere. The construction does not need an inverse derivative or a choice of maximal path.

Now take the Lipschitz field V(U)=V_{chi(d(U))}(U). The d_j are constants along its trajectories, so kappa stays fixed there and the original nonlinear coarse output is conserved. The flow preserves Haar exactly: approximate chi as a function of the d_j uniformly by smooth functions chi_n (on a compact neighborhood of their range). The resulting smooth fields are still divergence free. Indeed the parameter-derivative contribution is the derivative of chi_n along partial_kappa V_kappa, which is zero because dd_j(V_kappa)=0 for every kappa. The approximating fields converge uniformly, and their flows converge for each bounded time interval by comparison with the Lipschitz limit field. The identity for integrals of continuous tests then gives Haar preservation of the limiting flow. Along it all time derivatives used below are computed at fixed kappa; no derivative through a max tie is taken. This also works when disjoint private groups are swept simultaneously.

## Uniform test bound, and what it does not test

Take a fixed family of the six smooth H with bounded derivatives on each group; for example smooth functions of quaternion coordinates in frozen frames. Then V_kappa and its first derivatives at fixed kappa are bounded uniformly in kappa and in the frozen exterior by compactness. For independently selected coefficient a_i on each group, the same finite-overlap plaquette estimate as in the plateau note bounds the second time derivative of the action A=sum Re tr(U_p)/2 by K sum_i a_i². The combined flow preserves all C and Haar, giving
     
    E[exp(lambda sqrt(beta) V A) | C, exterior]
        <= exp(K lambda² sum_i a_i²/2).
     
The concentration concerns only these restricted directions, with no geometric divergence correction. In fact the flow also preserves the scalar distances, so the same estimate holds if these are included as additional conditioning. It offers no control of changes of the distances themselves. It also cannot justify a conditional logarithmic Sobolev inequality, or show that these flows connect the states of one coarse fibre.

Nontriviality criterion: if the augmented map (all d_j, C_kappa) has rank 17 at a point, six smooth real tests may be chosen so the 23-form is nonzero there. For an algebraic check set u_a=I and choose w_a not commuting with h_a for all a. Then each pair of distance gradients in h_a is noncollinear: in quaternion coordinates these are the tangent projections of the two distinct nonopposite real-part linear functionals, dependent only when h_a lies in the 2-plane they span. Noncommutation rules that out. The coarse derivative in g is invertible by direct factorization C_kappa=g times a g-independent multiplier. Rank 17 follows in this coordinate fixture, not uniformly across exteriors. At u_a=w_a=I the two distance families coincide and that full-rank construction vanishes. In an independent finite-difference check with general near-identity noncommuting frozen factors, all 23 sampled transition fixtures had full row rank, with smallest observed singular value 0.03048 and null residual below 6.0e-16. These are algebraic checks rather than Gibbs sampling or proof of typicality.

Next question: determine what additional directions are needed to change the distance variables and test a genuine coarse curvature observable. A proof of single-step action-force concentration is not an iteration across scales.
