# A positive physical-time source test that does not extrapolate microscopic lags

**December 1.** Exact criterion for the actual positive Wilson transfer **once a normalized separated vacuum source is available**, plus a variational sufficient condition in the true stationary channel. Does not supply those missing inputs. This follows the [polynomial near-microscopic anchor](2026-12-01-polynomial-weak-coupling-local-plaquette-anchor.md), which loses too much under Jensen iteration to fixed physical time.

## A stable random physical-time average

At each lattice spacing a let U be ground-normalized, v_a the centered vacuum source normalized after a fixed positive reference delay, and c_a(n)=⟨v_a,U^n v_a⟩ its normalized extra-delay curve. Put q=exp(−sa) with s>0 fixed. For a fixed integer k≥1 define

    R_(a,k)=⟨v_a,[(1−q)(I−qU)^−1]^k v_a⟩
            = Σ_(n≥0) (1−q)^k binom(n+k−1,k−1) q^n c_a(n).

The weights are nonnegative and sum to one by the power series. They describe failures before k successes in Bernoulli trials with success probability 1−q. Thus a finite numerical enclosure propagates simultaneous certified covariance intervals by averaging, never by the signed monomial cancellations of the [Krylov inversion](2026-12-01-wilson-source-krylov-physical-delay.md). For n>N the omitted probability is exactly Pr(Bin(N+k,1−q)≤k−1). One may use 0≤c_a(n)≤c_a(N) for the unresolved tail because U is positive. The weight on delays n≤N is at most (1−q)^k binom(N+k,k), from the hockey-stick sum. For any N=o(1/a) that weight tends to zero; even succeeding at all microscopic lags cannot determine this average. The typical physical delay of the weights is of order k/s.

## Why this tests physical rather than lattice retention

In the energy probability of v_a, (x=e^{-aE}) and the filter on one spectral value is (G_a(E)^k=[(1-q)/(1-q e^{-aE})]^k). It decreases from one with E and converges at fixed E to ((s/(s+E))^k). For M>0 set θ_a=G_a(M). With p_a(M)=Pr(E≤M),

    θ_a^k p_a(M) ≤ R_(a,k) ≤ θ_a^k+(1−θ_a^k)p_a(M).

Therefore a strictly positive liminf of R along a given sequence forces a strictly positive retained mass below some fixed finite M: take M large enough that the limit of θ_a^k is smaller than half that liminf. This in turn gives a nonzero uniform lower bound on every finite extra physical-delay normalized covariance via p_a(M) exp(−M a n). Conversely if c_a(ceil(τ/a)) has positive liminf for any fixed τ>0, then c_a is bounded above there by p_a(M)+exp(−Mτ), forcing a positive liminf of p_a(M) for a suitable M and hence of R. The conclusion applies along the same subsequence if that is how the input is qualified. An ∞ energy atom is allowed as a limiting escape channel and does not pass the test. No claim is made about the absolute anchor or exclusion of low energies; this is retention in a single normalized channel, not a decay or gap criterion.

## A true Wilson variational path instead of long-lag extrapolation

For k=1 the inverse of (I-qU) is positive, so completing the square gives

    R_(a,1) = (1−q) sup_g [2 Re⟨v_a,g⟩−⟨g,(I−qU)g⟩].

In the stationary vacuum ground transform, P is the actual reversible Wilson one-slice Markov operator, and for an invariant spatial test g its exact form is ⟨g,(I−P)g⟩=½ E_vac|g(X_1)−g(X_0)|². No substitution of auxiliary link sweeps for physical time is made. After optimizing over real or phase-aligned scalar multiples, an actual family of trial tests with norm ≤G, overlap at least c>0 with the normalized source and physical one-step Dirichlet form ≤Ba would give

    R_(a,1) ≥ (1−q)c²/[(1−q)G²+qBa],

with positive limit lower bound (s c²/(sG²+B)). This states precisely a different transport task: construct a gauge-invariant slow/enough-overlap trial family in the **true** law. A large raw one-step plaquette variance, a replica heat-bath gap, or a fitted finite-cycle covariance does not show it.

The [fixture](2026-12-01-positive-resolvent-fixtures.mjs) checks 200 negative-binomial truncation identities exactly in integer arithmetic and verifies the spectral split on finite measures. Separate internal audit checked the variational and continuum-scale quantifiers. **Next:** test an actual spatially extended gauge-invariant trial against this O(a) Dirichlet and nonvanishing source-overlap gate. The Maxwell control may also retain such a normalized channel; retention is a prerequisite, not the sought interacting infrared distinction.
