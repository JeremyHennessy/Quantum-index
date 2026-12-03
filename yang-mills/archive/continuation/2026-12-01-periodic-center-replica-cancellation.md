# The periodic Wilson sign covariance is negligible after averaging the actual quotient

**Scope:** exact conditional-replica cancellation plus an unconditional joint Wilson probability input on finite dyadic isotropic four-tori. Allows rough quotients, local parity sources and all periodic lift classes. It is an absorbed *conditional* contribution to separated correlations, not an estimate on the surviving continuous-quotient covariance and not a mass gap. It extends the earlier [smooth open-box gas](./2026-12-01-smooth-quotient-center-clustering.md) without claiming a pointwise bound contradicted by the [forced-sheet fixture](./2026-12-01-periodic-flat-quotient-forced-sheet.md).

## Involution on an exact disagreement component

Draw the field Q of all SO(3) links from its actual Wilson marginal, then two independent center lifts given Q. Let z,z′ be the physical plaquette signs and I,I′ their negative indicators. Use any measurable sign convention at zero trace. Each replica before conditioning has the same actual SU(2) Wilson law; the replicas are not independent before conditioning. Conditional on Q, z and z′ live in the same affine class η(Q)+d C¹ of mod-two two-cochains, with weights proportional to exp(βΣ r_p z_p) when signs are represented multiplicatively. All patterns in the fiber have the same count of link-sign preimages. See the standard [periodic center constraints](https://arxiv.org/abs/hep-lat/0009010).

Their disagreement support D is an exact two-cochain even when η is not closed. In the shared-cube face graph each component of D is separately closed, since a cube cannot meet two such components in faces. A component C of D can be swapped between the two replicas if it is exact: toggle both signs on C, preserve both affine constraints, preserve the product weight site by site, and keep D unchanged. The swap is its own inverse. A closed C need not be exact: if its flux is nonzero, the same periodic-plane parity test as in the forced-sheet example yields |C|≥L².

Now conditional covariance of occupation equals half the conditional expectation of (I_p−I′_p)(I_q−I′_q). The product vanishes unless both sites disagree. If the p component is exact and does not contain q, perform the swap there; only the first factor changes sign. Hence

    |Cov(I_p,I_q | Q)|
      ≤ (1/2) P(p lies in a component containing q or having nonzero flux | Q).

This uses an exact conditional involution, not conditional rarity, and it handles each lift class separately. In the bad event the component size is at least m₀=min(d(p,q)+1,L²), using graph distance of the same shared-cube face graph of degree at most 20.

## Two true marginals pay for the long component

For any specified connected set of m disagreeing faces choose their distinct lower-corner unit four-cubes, at least k≥m/6. A chosen cube has a witness negative face in at least one replica. For each of the 2^k assignments of witness cubes to replicas, Cauchy–Schwarz applied to the joint law of the two draws bounds its probability by q_β^(k/2): each separate marginal obeys the prescribed bad-cube bound of [Bhattacharjee et al., Theorem 140 v6](https://hexagonmath.org/pdf/2610.00341v6#page=77). The fixed chord threshold can be chosen small, below every negative-trace face's distance to identity; then q_β≤min(1,Cβ⁶exp(−cβ)). This use of the theorem only requires the true single-replica marginals, not conditional control or product structure. When 2sqrt(q_β)<1, a union bound yields (2sqrt(q_β))^(m/6) for that candidate.

Count at most 400^(m−1) size-m connected candidates containing p. For τ_β=400(2sqrt(q_β))^(1/6)<1, sum over m≥m₀ to obtain

    E_Q |Cov(I_p,I_q | Q)|
      ≤ τ_β^m₀ / [800(1−τ_β)].

The average is of an absolute value, not cancellation between quotients.

## Exactly what drops out of the full curvature covariance

For D_p=β(1−r_p)+2βr_p I_p, the absolute conditional covariance inherits the bound with a factor at most 4β². For signed deterministic weighted packets F_A,F_B, sum this bound with their respective ℓ¹ weights; all physical cutoff factors must be included in these weights. On a fixed physical dyadic torus, with separated supports a fixed positive physical distance apart and polynomially bounded packet factors, the resulting error is smaller than every cutoff power as spacing a→0 and β→∞: m₀ is at least order 1/a, while τ_β→0. This remains an assertion in the finite regulator about a discarded term, not about existence of either limiting packet. Explicitly,

    Cov_Wilson(F_A,F_B)
      = Cov_Q(E[F_A|Q], E[F_B|Q])
        + E_Q Cov(F_A,F_B | Q).

The last term is controlled as above; the first is open. In particular the conditional means need not be local functions of Q merely because conditional sign covariance decays on average.

For bounded marks whose sign inputs are A,B respectively, one can instead swap every exact D component hitting A on the event that none of those components hit B or is nonexact. This swaps the entire A mark between replicas and leaves the B mark unaltered. The prefactor becomes at most 2 times the product of the bounds on the marks, with a union bound over |A| roots and m₀ using d(A,B). This version applies only once finite sign supports and physical normalization are specified.

## Verification and next physical question

An independent weighted finite fixture on two cubes sharing one face enumerated 1,048,576 ordered pairs over four affine parity classes. The marked-face product was nonzero on 262,144 pairs. On the 131,072 disconnected pairs, the selected component swap preserved both parity classes and flipped the product, with the cancellation verified to 6.14×10⁻¹⁸ in direct weighted sums. Cohomology and true-law bounds above are analytic, not inferred from the fixture.

At this stage the conditional sign covariance is no longer the first physical-separation blocker. Next quantify how the projected means vary under a local change of quotient links and distinguish their smooth curvature term from the response to changed parity sources and flux. Even a local mean representation would still require an interacting continuous-quotient clustering estimate before any spectral conclusion.