# The actual Wilson quotient is approximately spatial Markov across a thick shared shell

**Scope:** a joint conditional law in total variation, averaged under the true dyadic periodic isotropic SU(2) Wilson measure. The shell carries all its SO(3) links, not a small blocked statistic. This is an interface condition for blocking, not a contraction in the continuous data on that interface.

Partition the links as inner L, shared shell S, and exterior R. Let A be the plaquettes touching L and B those touching R in the shared-cube plaquette graph. Require d(A,B)>w≥1 and require the distance-w face neighborhood of A to be contained in a lifted contractible cubical box with no wraparound. For example use an inner rectangular box kept away from a surrounding shell's outer edge by a thick layer. A and B are disjoint, so no face reads both L and R. Write Q_X for all quotient links indexed by X. With q_β the prescribed bad-cube base of [Theorem 140](https://hexagonmath.org/pdf/2610.00341v6#page=77), τ_β=400(2sqrt(q_β))^(1/6)<1, and V the number of sites, we prove

    E_{Q_S} TV( Law(Q_L,Q_R | Q_S),
                 Law(Q_L | Q_S) ⊗ Law(Q_R | Q_S) )
         ≤ min(1, (6V/400) τ_β^w).

TV is the supremum over events. In particular disjoint regions can be conditionally decoupled at any fixed cutoff accuracy when β grows logarithmically, by taking enough layers for the stated volume factor. This is not a bound uniform over prescribed shell fields.

## Replica gluing across a shell, not complete quotient conditioning

Choose a measurable SU(2) lift of each SO(3) link by a fixed per-link section. In this representation the center sign variable is **reference curvature** s=dσ, *not* the physical trace sign. It runs over exact plaquette two-cochains with uniform base multiplicity independently of Q. In a local lift t_p=Re B_p, the weight is exp(βΣ s_p t_p) in multiplicative sign notation, also valid with arbitrary global measurable charts. This fact is essential: the physical affine classes may differ in L and R, whereas s is exact in every replica.

Given Q_S, draw two independent samples of (Q_L,Q_R,s) and (Q′_L,Q′_R,s′) under the exact Wilson conditional law. Before conditioning each replica has its own original Wilson marginal. Face t_p agrees between the two replicas on every shell-only plaquette. Form D from s-versus-s′ disagreements over all faces; it is closed, and each shared-cube connected component is closed. Select all components meeting A. Call a pair good if each selected component is exact and none touches B.

On good pairs swap the entire Q_L and Q′_L, and simultaneously interchange s and s′ on each selected component by adding it to both reference cochains. This is well-defined in the exact sign class and preserves conditional product Haar for the quotient links and uniform counting for the sign cochains. It is an involution because D and the good event are unchanged. On faces in A both t_p and the reference signs exchange (or the reference signs were equal); on faces in B neither changes; on other faces t_p=t′_p and exchanging signs preserves the summed energy. Therefore the two-replica Boltzmann weight is preserved. Extend by the identity on the bad event.

The first sample after the involution has exactly the original conditional joint law. The pair (Q′_L,Q_R) before the involution has the independent conditional product law we want. Those two projected pairs are identical on the good event. This coupling proves the conditional TV bound by the conditional bad probability, and does not rely on bounding a covariance only for a selected test function.

## Paying for the bad event in the actual two marginals

If a component touching A hits B, it reaches graph distance w from A. If such a component is nonexact, it cannot remain in the prescribed contractible neighborhood (a closed dual surface supported there is null-homologous); thus it also reaches distance w. From a rooted path in that component choose w consecutive distinct faces outside A after the last visit to A before first reaching distance w. A shortest connecting path is simple, and those first w faces are all within distance w of A; they cannot be in B. Their t_p agree and their reference signs disagree, so **each is physically negative in at least one replica** (ignoring trace-zero null sets). This last assertion is only used on the shared shell, not on all faces of D.

For a prescribed connected shell set of size w, at least w/6 distinct lower-corner cubes have a negative witness. Exactly as in the [two-marginal bound](./2026-12-01-periodic-center-replica-cancellation.md), assign each such cube to a replica and use Cauchy–Schwarz with the genuine marginal joint bad-cube bound. This yields (2sqrt(q_β))^(w/6). Count size-w connected sets at most 6V·400^(w−1) on the degree-20 graph. This proves the averaged TV assertion without any worst-case conditional source or flux estimate.

## Verification and limit of the result

A two-cube with a common face fixture used 262,144 ordered pairs of closed sign assignments with activities altered at marked left/right sites and identical elsewhere. For 229,376 non-crossing pairs the simultaneous inside-activity and component swap preserved both exact parity constraints and each pair's integer combined action; 32,768 pairs were flagged as reaching the exterior. The continuous conditional Haar and torus topology steps are analytic.

This strengthens local-mean approximation to a property of the entire conditional block distribution. It still leaves the unconditional interaction **through Q_S** unconstrained: even a massless local Gaussian model is exactly spatial Markov with an appropriate full separator. The next research question is whether a smaller gauge-invariant state derived from Q_S is sufficient, with quantified error and physical cutoff dependence, and whether the effective transfer of that state contracts across physical blocks. No inference of exponential clustering, continuum existence or mass gap follows.