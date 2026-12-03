# First original-link multiscale test: source-weighted shell regression with a summable error

**Addresses obligation B only in part.** Actual finite periodic dyadic SU(2) Wilson law, using original links and their continuous SO(3) quotients. The goal is to determine whether the error from discarding everything outside each observed quotient collar must accumulate at physical block size. The result controls that error for a specified local source. It does **not** show that the continuous collar correlations decay, or that smaller summaries are sufficient.

## Exact setup and estimate

Let F(Q_A) be a centered inner quotient observable with finite norm in L^p for p>2, with any desired physical normalization included in F. Use nested boxes with collars S_i and larger exteriors O_i such that the outside-of-inner-region sigma-fields E_i=σ(Q_(S_i),Q_(O_i)) are decreasing, S_(i+1) is measurable in E_i, and the geometric hypothesis of the [actual shell swap](./2026-12-01-quotient-shell-approximate-markov.md) holds at every cut. Include the whole support of F on the inner side. Set h_i=E[F|Q_(S_i)] and M_i=E[F|E_i]. Let K_i be the true conditional expectation from functions of Q_(S_i) to functions of Q_(S_(i+1)). These are actual two-shell conditional kernels, not independently generated Markov transitions.

The true Wilson averaged conditional TV error between joint inner/exterior quotient and conditional product is ε_i≤min(1, |H_i| τ_β^(w_i)/400) with the [sharper interface count](./2026-12-01-quotient-shell-conditional-information.md). Disintegrate over Q_(S_i),Q_(O_i). Couple two copies of F at the respective conditional kernels given E_i and given only the collar, storing the latter with the same exterior in the coupling. The probability that they differ is at most ε_i, since TV is averaged and pushing through F cannot increase it. Each coupled copy has the same unconditional scalar law F. Conditional Jensen for their conditional mean difference and Hölder on the mismatch event give

    ||M_i−h_i||₂ ≤ 2 ||F||_p ε_i^(1/2−1/p).

E_i contains Q_(S_(i+1)), so h_(i+1)=E[M_i|Q_(S_(i+1))] exactly. Therefore the L² regression error in replacing that step by K_i h_i is at most the displayed quantity. Since K_i is an L² contraction between the correct true marginals, iterating and telescoping yields

    ||h_n − K_(n−1)…K_0 h_0||₂
       ≤ 2 ||F||_p Σ_(i<n) ε_i^(1/2−1/p).

This holds for growing numbers of nested scales without pretending the outer full quotient is exactly Markov. Conditional sign-lift errors already controlled by the replica argument enter through ε_i. An original SU(2) local gauge-invariant observable first needs a compatible [box projection](./2026-12-01-local-box-algebra-quotient-reduction.md) and its own physical norm/error calculation; the theorem itself is for quotient sources.

At β(a)≳log(1/a), the actual prescribed-cube tail makes τ_β≤a^c for some c>0 at small a. For a fixed physical observation window, O(log(1/a)) dyadic collars and polynomial interface size |H_i|≤C a^-k, choose a fixed collar width w large enough for any specified error power, provided ||F_a||_p grows at most as a fixed power of 1/a. Then the additive error above is smaller than that prescribed power along the whole sequence, while physical collar thickness a w tends to zero. This relies on a lower logarithmic growth bound, not β(a)=O(log(1/a)) alone. The bound is meaningless if the chosen source has a vanishing positive-time norm faster than the available error.

## Falsifier and concrete next question

The theorem controls loss from using the quotient collar but leaves the actual K_i unchanged. In a pair of perfectly correlated Bernoulli(p) variables, joint vs product TV is 2p(1−p)→0, but their centered normalized rare-event indicator has correlation one. Thus small unweighted TV across an interface can never be interpreted as uniform L² contraction of a retained continuous mode. Separately the [massless shell control](./2026-11-26-gaussian-shell-contraction-negative-control.md) shows why even a uniform **multiplicative** shell loss is not a fixed-additive-distance mass mechanism. And the [actual straight Haar test](./2026-12-01-straight-blocking-joint-haar-obstruction.md) rules out expecting raw straight links to carry the missing information.

The next smallest falsifiable test is now precise: choose one continuous curvature response h_i normalized by its separated/positive-time norm; prove it preserves useful information under a gauge-invariant local statistic and estimate ||K_i h_i|| relative to ||h_i|| at an additive physical increment, with an error that can be normalized by the starting signal. The regression inequality alone does not estimate that ratio. Do not repeat quotient-only locality in a wider example and call it progress on this missing continuous dynamics.