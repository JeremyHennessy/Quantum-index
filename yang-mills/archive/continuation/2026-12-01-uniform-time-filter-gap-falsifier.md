# Stable fixed-physical time filters cannot manufacture a visible gap

**December 1.** Exact spectral comparison for an ordinary vacuum Wilson transfer at fixed regulator and any *independently established* sequence of its normalized spectral limits. It extends the [single local Maxwell time-profile test](2026-12-01-local-plaquette-time-smear-calibration.md) to cutoff-dependent filters and supplies a sharp instability example if the filter budget is left unchecked. It makes no assertion about actual Wilson low-energy support or the existence of its continuum limit.

## Calibrate the time filter against a separated anchor

For each cutoff a, let H_a be minus the logarithm in physical units of the vacuum-normalized positive Wilson transfer ([Lüscher](https://bib-pubdb1.desy.de/record/396349)). Begin with a vacuum-centered local plaquette source vector S_aΩ and remove any transfer-kernel modes by positive time. Put T_a at a mesh delay converging to fixed t₀>0, assume C_a(T_a)>0 and use the anchored vector e^(−T_a H_a/2) S_aΩ / sqrt(C_a(T_a)). If half the mesh time is not an integer step, this vector still exists by positive spectral calculus; Euclidean realizations can use even integer delays. Let ν_a be its energy probability on the one-point compactification [0,∞]. A point at ∞ in a limit is allowed, not interpreted as finite physical energy.

Use a real finite signed measure μ_a on a fixed physical interval [δ,T], 0<δ<T with ||μ_a||_TV≤B. For lattice evaluation μ_a can be supported exactly at admissible times. Write G_a(E)=∫e^(−sE)dμ_a(s), setting G_a(∞)=0, and demand a retained norm fraction at the anchor:

    w_a = ∫ |G_a(E)|² dν_a(E) ≥ c > 0.

The normalized filtered spectral probability is |G_a|²ν_a/w_a. This is a relative stability condition; it cannot by itself give a nonvanishing absolute Wilson anchor C_a(T_a) in matched physical units.

## Stable filtering preserves arbitrarily light positive mass

Suppose ν_a converges weakly to ν, and 0 is an accumulation point of the positive-energy support of ν. For every ε>0 there is a strictly positive lower liminf of the filtered weight of 0<E<ε, uniformly over admissible filters.

Proof: weak-* compactness on [δ,T] supplies subsequential limits μ for all proposed bad filter sequences. G_a then converges uniformly to G on compact energy intervals by pointwise convergence and a uniform Lipschitz bound TB, and on all of [0,∞] by the tail bound B exp(−δ E). Thus w≥c and the subsequential filtered spectral limit is |G|²ν/w. The bounded-time Laplace transform G is entire. It is not identically zero by w≥c. It cannot vanish on a sequence of positive support points approaching zero. Take a continuous χ with 0≤χ≤1, strictly positive on (0,ε), zero elsewhere including at zero. At some point in supp ν both χ and |G| are strictly positive, and hence integration over a neighborhood gives ∫χ |G|² dν>0. This contradicts any proposed sequence with the low-energy weight going to zero. Use of χ handles strict endpoints and excludes even an atom at E=0, which alone would not imply the result. This proof is uniform but does not give the lower coefficient from finitely many data.

A stable time filter can remove a finite collection of exact spectral lines, or change powers of small-energy density, without creating a threshold in a channel whose positive support accumulates at zero. The Maxwell packet above is a concrete comparator. No such support assumption is made for Wilson in the current project, and the argument does not compare distinct spatial sources.

## Why the uniform budget relative to the norm floor matters

Take a comparator probability with half uniform on [0,1] and half supported at E=2. Fix δ,L>0. The filter

    G_n(E)=e^(−δE)(1−e^(−LE/n))^n

has signed coefficients at time δ+jL/n all within [δ,δ+L]. For E∈[0,1], G_n(E)/G_n(2)≤e^(2δ)/(1+e^(−L/n))^n. Dividing by G_n(2) fixes the atom's retained weight and forces all lower weight to vanish. Yet the total variation is now 2^n/G_n(2), diverging very rapidly. Without the division, the retained norm fraction tends to zero. Thus using arbitrarily high order differences with post-normalization can fake an apparently isolated channel even at fixed physical time support. This example is a synthetic spectral positive measure, not a Wilson ensemble.

The [fixture](2026-12-01-uniform-time-filter-fixtures.mjs) checked 707 bounds across seven orders and confirmed the atom stays fixed. A separate internal reviewer verified the compactness, support and anchor implications. **Decision:** moment filtering alone cannot qualify the actual interacting source. Move back to a genuine Wilson-specific separated anchor or source response in matched units; if neither is available, record the first missing dynamics step instead of adding more filters. No physical-scale Wilson rate is claimed.
