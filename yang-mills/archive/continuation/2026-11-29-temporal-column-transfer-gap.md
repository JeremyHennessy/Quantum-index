# A finite-step Wilson vacuum gap at any fixed temporal coupling

We retain the exact space-time path representation and positive spectral-measure argument of [the direct finite-step note](2026-11-29-direct-finite-step-vacuum-gap.md), but replace the single-variable comparison by a coupling of entire temporal columns. This removes its small-t assumption. For every t>0 put d=1−e^(−2t). If

    12 tanh(|v|) (1+d)/(1−d) < 1,

then there exists γ>0, independent of spatial box size, such that every nonvacuum eigenvalue of the vacuum-normalized transfer is at most e^(−γ). More explicitly any γ>0 satisfying

    d e^γ < 1,
    A_γ = 12 tanh(|v|) (1+d e^γ)/(1−d e^γ) < 1

works. This is an explicit weak-spatial region at arbitrary fixed t, shrinking rapidly as t increases. The rates are not intended to be sharp; at v=0 the physical free band is far below this vacuum cut. No first-band isolation or continuum limit follows.

## One vertical chain with arbitrary external fields

Work on the open temporal segment 1,…,N with fixed slices at 0 and N+1. Given all other spatial-edge columns, a single edge column is a one-dimensional path with adjacent kernels exp(t tr(U' U⁻¹)/2) and arbitrary positive one-site weights. This follows since each spatial plaquette contains a given edge at most once and couples no times. Boundary slices only add fields at 1 and N for the temporal endpoint bonds.

If two versions of this path law differ at just one one-site weight, say time s, the s marginal likelihood ratio is exactly proportional to the changed weight ratio. If that log ratio has oscillation L, couple the s marginals maximally with mismatch probability at most tanh(L/4). Given the midpoint value, the two half paths are conditionally independent, and both versions have the same conditional transition kernels on the halves. For the forward half, given a value x, the next distribution is proportional to exp(t tr(y x⁻¹)/2) h(y) dy for a positive weight h incorporating the next site and future partition function. Each such conditional is at least e^(−2t) times the common probability h(y)dy/∫h. This also holds backward with the past partition function in h. Use the common part when the chains differ, and copy transitions once they coincide. A single coupled pair of whole columns then has mismatch at i bounded by

    tanh(L/4) d^|i−s|.

This estimate holds with arbitrary one-site fields and either temporal endpoint. For a change to several weights, interpolate by changing them one at a time and glue the successive whole-path couplings along their common marginals. Standard disintegration on finite products of compact groups, or an explicit chain of conditional kernels, gives a single pair coupling; mismatch probability at any i is bounded by the sum of the individual bounds by the union bound. Couplings can be chosen measurably using likelihood densities and conditional transitions.

## Column comparison on the interacting slab

Compare two Gibbs slab distributions with any two given pairs of outer slices. Update both configurations by randomly choosing the same spatial edge column and sampling its exact conditional law in each copy; use the coupling above. The two marginals stay at their respective Gibbs laws if initialized there. Let p_{e,i} denote current mismatch probabilities at spatial edge e and time i. An external disagreement at (e',s) changes an e conditional weight only via spatial plaquettes shared by e and e' at s. Each shared term has log-ratio oscillation at most 4|v|, and may be changed separately. Let m(e,e') count those spatial plaquettes; Σ_{e'≠e}m(e,e')≤12. For an update of e the new mismatch probability is bounded by

    (C p)_{e,i} + b_{e,i},
    C_{(e,i),(e',s)} = tanh(|v|) m(e,e') d^|i−s|,
    b_{e,i} = tanh(t)(d^(i−1) + d^(N−i)).

The boundary term overestimates differences in both outside slices, only on the matching temporal edge. No assumptions are made about their size or joint law. If M is the number of spatial edge columns the full update inequality is p_new ≤ [(1−1/M)I+C/M]p + b/M.

Use weights w_i=exp(γ min(i−1,N−i)); their ratio w_i/w_s≤exp(γ|i−s|). The weighted ∞ norm of C is at most A_γ, and ||b||_w≤2 tanh t. Iterate the random-scan inequality. For each finite slab the initial weighted norm is finite; at every fixed box it vanishes from the eventual bound under the contraction factor 1−(1−A_γ)/M. Therefore for a one-slice observable F at i the difference of its two stationary expectations is bounded by

    (2 tanh t)/(1−A_γ) · exp(−γ min(i−1,N−i)) · Σ_e osc_e(F).

Indeed the marginal expectations are unchanged by all joint updates, and the pointwise oscillation inequality applies to the coupled slice at every stage. This avoids any requirement that the entire coupled finite-slab process converge.

## Spectral conclusion and exact scope

In the stationary path measure associated with the positive Wilson transfer, condition on slice zero and on slice N+1. The interior conditional law is the slab just compared. Average over the far-end laws under the respective conditioning on slice zero, then let N→∞ for fixed i; the bound was uniform in both endpoint configurations. The oscillation of the conditional expectation given slice zero is O_F(e^(−γi)), with a prefactor allowed to depend on the finite spatial support or box. The Markov transfer autocorrelation has a positive spectral measure. Taking i→∞ for each finite spatial box and using density of bounded one-slice observables therefore bounds the normalized transfer spectrum off the vacuum by e^(−γ), independently of box size.

The argument is a direct coupling proof in the joint path measure, akin to [block comparison methods](https://web.math.princeton.edu/~rvan/dobrushin130819.pdf); no novelty claim for the general method is intended. It allows nonzero spatial coupling for every fixed temporal lattice step parameter, including outside the earlier one-site contraction region. Since 1−d=e^(−2t), the explicit threshold is not uniform as t→∞; neither the exponent nor the coupling radius can be read as a continuum gap. The stronger physical first-band isolation and higher-spin overlap uniformity at finite step remain open in this approach.
