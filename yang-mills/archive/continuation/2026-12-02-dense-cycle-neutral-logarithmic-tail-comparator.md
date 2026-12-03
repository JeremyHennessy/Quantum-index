# Short cycles can preserve a centered neutral tail under the exact native-form last noise

2026-12-02 UTC. A comparator, not the actual Wilson prior. This checks why the [actual cyclic trunk bound](2026-12-02-native-cyclic-bundle-conditional-trunk-washout.md), by itself, cannot control the full neutral observation network. The obstruction is realized with the exact compact positive one-link noise form, local gauge invariance, mixing (no phase plateau), and longitudinal reflection positivity.

## A bounded mixing scalar with the precise slow tail

Use independent two-state stationary symmetric sign chains S_j(i) indexed by longitudinal cell i and j≥1. The j-th transition matrix preserves the fair sign law and has nonconstant eigenvalue t_j=exp(−2^−j). It is reversible and positive; E[S_j(0)S_j(i)]=t_j^|i|. Put H_i=c Σ_(j≥1) 2^(-3j) j⁻¹ S_j(i), with a fixed positive c small enough that |H_i|≤1. This converges absolutely uniformly, has mean zero, and

    C_H(i) = c² Σ_(j≥1) 2^(-6j) j⁻² exp(−|i| 2^−j).

The independent product chain is mixing: first take cylinder functions with finitely many coordinates, which mix by the finite product of mixing sign chains, then approximate in L². In particular the visible H process has no residual plateau. For large i let J=floor(log₂ i). The j=J term supplies a lower bound proportional to i^-6/(log i)². The j≥J tail satisfies the corresponding upper bound by geometric summation. For j<J, write j=J−h. If j≥J/2, the relevant weighted series is bounded by Σ 2^(6h)exp(−2^h), with j^-2 of order J^-2. If j<J/2 the exponential suppression dominates every remaining power. Thus

    C_H(i) is of order i⁻⁶/(log i)².

No single asymptotic constant is claimed on this dyadic grid. In particular Σ_i i⁵ C_H(i)<∞ whereas Σ_i i⁶ C_H(i)=∞. Replacing it by C_H(i)−C_H(2i) preserves this obstruction: for j near J the factor exp(−i 2^−j)−exp(−2i 2^−j) is still a positive constant, and the upper follows from C_H(i). There is no constant phase contribution available to cancel.

## Genuine compact final noise reads the scalar through short cycles

Use a connected ladder graph with a spaced family of edge-disjoint elementary loops, one per cell. Given the hidden H fields, set the predicted link centers in an initial gauge to identity except for one edge of each loop, whose scalar quaternion part is H_i (take a fixed imaginary axis and nonnegative imaginary length). Independently randomize all local site gauges of these predictors. This creates a gauge-invariant ensemble of predicted fields on the true compact link groups. It is **not** claimed to arise from the pinned Wilson prior or its physical selectors.

Add the exact native-form final conditional independent central noises exp(λ Re W) with fixed λ>0. On each loop, its real normalized trace O_i has conditional expectation r_1(λ)^4 H_i, since each oriented independent fundamental mean is the scalar r_1 and the site gauges cancel along the loop. Edge-disjoint O_i are conditionally independent given H and the site gauges, and their trace law does not depend on those gauges. It follows that the actual observed distant covariance in the comparator is

    Cov(O_0,O_i) = r_1(λ)^8 C_H(i)         (i ≠ 0).

This is a scalar, gauge-neutral channel with the same slow tail, despite the true fresh per-edge noise. The observed process is mixing by the hidden-chain construction and independent emissions. It is reflection-positive along the longitudinal cell axis: conditional on the full hidden central sign state, the two half histories and their measurement noises are independent and identically reflected by reversibility. Include the central observation among the conditioned variables for tests touching the central cell. Therefore the reflected squared norm of a test is nonnegative. These are one-dimensional reflection and covariance facts, not four-dimensional Euclidean stress Ward identities.

In a two-parallel-link contracted version, use one nontrivial center between adjacent nodes and one identity center; the invariant relative trace of the two noisy links retains the same H_i with coefficient r_1² instead. The [conditioned trunk-product estimate](2026-12-02-native-cyclic-bundle-conditional-trunk-washout.md) still holds on this comparator, since its proof places no constraint on the earlier centers. Thus conditional long-product washout and a slowly decaying neutral relative-cycle signal can coexist in the same positive observation model.

## What this rules out

A bound on long conditional paths plus exact gauge covariance, native final noise, longitudinal reflection positivity and the numerical fifth-moment budget does not control the unconditioned neutral sixth moment. This does not use a fixed non-mixing phase variable, a gauge-dependent reporter or a failure of native link normalization. The actual pinned Wilson prior may still rule out this collective neutral cycle mechanism, but doing so requires an interacting estimate on its retained relative-cycle response or another full source route. The construction verifies no physical cutoff continuation, no stronger physical Ward consequence or mass gap. Perimeter/coherent and other Maxwell or hidden-spectrum controls are not replaced. Independently reviewed and [376 arithmetic checks](verify-neutral-cycle-logarithmic-tail.mjs); not formal or external verification.
