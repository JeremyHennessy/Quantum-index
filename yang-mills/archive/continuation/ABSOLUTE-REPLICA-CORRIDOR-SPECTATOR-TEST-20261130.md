# Absolute replica corridor coefficients fail on gapped independent spectators

30 November 2026. A falsifier for an unsigned route after [the exact signed periodic corridor representation](SIGNED-REPLICA-TRACE-CORRIDOR-20261130.md). The result is for a solvable transfer model, not a counterexample to decay in the Wilson law.

For a positive one-copy slab kernel K, with two endpoint pairs (x,x'), (y,y'), define
```
ell = log( K(x,y) K(x',y') / [K(x,y') K(x',y)] ),
r = tanh(ell/2).
```
The absolute value of r is invariant under swapping either endpoint pair. Thus its expectation under the exact unordered-pair law can equivalently be evaluated on *ordered independent replicas of the actual periodic model*. This is not a calculation under an artificially independent bond or parity prior. Tensor products add ell, rather than multiplying the already computed single-coordinate r.

## A uniform-gap reference model

Let the one-coordinate spin be ±1 with transition T_λ(x,y)=(1+λ xy)/2, 0<λ<1, on an N-step periodic ring. The width-u kernel is T_λ^u(x,y)=(1+λ^u xy)/2, for 0<u<N. In the one-copy ring the endpoint spins of that slab are fair and have correlation
```
c = (λ^u + λ^(N−u)) / (1+λ^N) > 0 .
```
This follows from multiplying T^u(x,y) by T^(N−u)(y,x). Hence it retains the finite-period wrap contribution. Write J=atanh(λ^u)>0. The single-coordinate ordered-replica log odds for the slab are ell=J(x−x')(y−y'); independence of the two whole replicas gives E ell=2Jc>0. Its values are ±4J and 0, with the + and − probabilities (1+c)²/8 and (1−c)²/8. These are direct endpoint counts.

Attach M independent spectator coordinates with the same transfer, on the same periodic ring, to any fixed local subsystem containing the sources. Their independent ℓ_j add to the local log odds ℓ_loc. The coefficient |r_total| converges to 1 in probability and expectation as M grows, not to any uniform number below 1. This follows from the law of large numbers and dominated convergence. In fact Hoeffding applied to bounded increments gives an exponentially small probability that Σ_j ℓ_j< M Jc; on its complement 1−|tanh((ℓ_loc+Σℓ_j)/2)| is exponentially small for fixed bounded ℓ_loc. The same limit holds in the presence of *any integrable nonnegative weight of the local subsystem* (including both local source weights when expressed under the ordered two-copy law), since conditional on that subsystem the spectators are independent and the integrand is bounded by the weight. For a fixed finite collection of slabs even the product of the absolute coefficients tends to 1, using a finite union of the individual exceptional probabilities. There is no independence assumption between different slabs' coefficients.

The one-particle finite-volume normalized transfer has nonvacuum operator norm λ even with all these spectator coordinates: all eigenvalues are products of 1 and λ. A local spin correlation is exactly c independently of M. For physical spacing a take λ=exp(−a m), m>0, and u(a)a→w>0 and N(a)a→P>w. The resulting physical gap remains m, while J and c have strictly positive limits. Thus the saturation persists for a prescribed physical corridor width even along refinement. It reflects the irrelevant ability to tell two complete replica configurations apart, rather than a failure of local mixing.

For a numerical replay at λ=.6, u=2, N=9, deterministic convolution of the exact three-value probabilities gives E|r| approximately .182860, .688705, .968565, .999989 for M=1,8,32,128, respectively (with no extra local subsystem). Convergence is proved by the analytic argument, not inferred from those numbers.

## Consequence for the Wilson test

Absolute cross-ratio control of *whole spatial boundary states* is not a stable sufficient strategy unless an extra genuine locality premise excludes this spectator mechanism. Small source-weighted probabilities alone do not help: the nonnegative weights in the control can be entirely local and the coefficients still saturate. This does not invalidate the signed marked trace identity, whose numerator and denominator cancel independent spectator partitions exactly. Do not discard signs and then try to improve only the size of the thermal boxes.

One next test is to marginalize spatial boundary variables not needed by a fixed source **before** forming the pair ratios. It removes independent spectators exactly. In the interacting theory the marginal boundary variables are generally not a Markov chain in time; nesting a product of reduced slab kernels requires a verified memory error. No physical corridor contraction or mass gap is asserted.
