# A strict finite-cutoff shell contraction and why the energy-only estimate is inadequate

**Scope:** exact actual finite Wilson law, including the continuous SO(3) orbit channel, not a continuum rate. This is a first bound on the adjacent channel in the [nested-shell criterion](./2026-12-01-nested-quotient-shell-markovization.md).

Choose any partition of the full signed link field into sides A,B separating the two shells. Let N be the number of plaquettes using links in both sides. The joint law has density proportional to exp(W(x,y)) relative to a product of the within-side laws; W is β times the sum of those crossing plaquette traces, so |W|≤βN. The actual conditional expectation K from centered L² of one side to the other satisfies

    ||K|| ≤ tanh(βN).

This also bounds the adjacent shell channel (taking each shell's gauge orbit and integrating all unused links is a contraction in L²). Thus the norm is strictly less than one on every fixed finite grid. No claim about the best norm for Wilson follows.

## Cross-ratio and L² proof

For fixed two B exteriors y,y′, the conditional A measures have likelihood ratio r whose maximum/minimum is at most exp(4βN); the normalizing constants cancel from this ratio of extremes. A pair of probability measures with likelihood in [m,M], containing 1 and with mean 1, has TV at most (M−1)(1−m)/(M−m) by the convex chord bound for (r−1)_+. At fixed T=M/m this is at most (sqrt(T)−1)/(sqrt(T)+1), by maximizing over m (equality at m=1/sqrt(T)). Thus the forward and backward conditional kernels both have oscillation contraction at most θ=tanh(βN). The inequality uses no sign independence or chart probability.

Their composition P=K* K is a positive self-adjoint Markov operator on one side and contracts oscillations at rate θ² per step. For bounded centered f, ||P^n f||∞≤θ^(2n) osc(f), since each iterate remains centered. Consequently its positive scalar spectral measure has no support above θ²: any mass above θ² would force its moments <f,P^n f> to exceed the established geometric bound eventually. Bounded centered functions are dense in L², so the spectral projector above θ² vanishes and the stated shell bound follows. The case θ=0 is exact independence. Tested the likelihood spread formula in 300 discrete comparison fixtures, with no violation.

## Limitation and next test

At fixed physical shell size a regular cut has order a⁻³ plaquettes. Along the contemplated logarithmic β trajectory, 1−tanh(βN) can be as small as order exp(−2βN) in this bound. This does not establish a nonvanishing contraction as the grid is refined. Worse, for a general bounded crossing interaction this precise inequality is sharp: two fair spins with weight exp(Jxy) have centered conditional expectation eigenvalue tanh(J), attained by the odd spin. Thus refining just the proof of an energy-cap assertion cannot replace a genuine Wilson-specific conditional estimate. It is not evidence that Wilson attains the cap.

The next bounded objective is to replace worst-case cross-ratio by an actual **source-restricted** adjacent response, with normalization and control of leakage under shell composition. One natural candidate is a compact gauge-invariant curvature packet, but its decay and identification with a renormalized physical source remain open. No conclusion about continuum existence, physical spectrum, or mass gap is drawn.