# Nested quotient shells can be replaced by an adjacent-kernel chain with a verified error

**Scope:** finite actual dyadic periodic Wilson quotient. The deduction uses the earlier [conditional information result](./2026-12-01-quotient-shell-conditional-information.md), not a claim that observations at different scales are exactly Markov. It identifies a quantitative continuous transfer criterion still to be proved.

Choose a nested sequence of pairwise disjoint annular link shells S_i in embedded cubical regions, arranged so that for every intermediate S_i all earlier shells occur on its inner side and all later shells on its outer side. Each intermediate separator, with its own width and recorded geometry, must meet the hypotheses of the earlier block theorem. Let X_i be its full quotient link data, or its exact site-gauge orbit. The latter choice is legitimate: for orbit-valued observations on both sides of a shell, conditional joint and individual kernels given full shell data are themselves invariant under site-gauge changes of those data. Compact gauge averaging gives orbit-invariant versions, so conditioning on the orbit gives the same kernels for those observations. Conditional information therefore satisfies the same bound by data processing. This argument does not apply to a further summary which is not the full orbit.

Let μ be the exact joint law of X_0,…,X_n. Define ν with μ's initial marginal and the actual adjacent conditional kernels μ(dX_i|X_(i−1)), ignoring earlier history. Every one-variable marginal and adjacent pair marginal of ν equals that of μ, by induction. Since the variables on either side are functions of the respective raw side data, the entropy chain rule gives

    D_KL(μ || ν)
      = Σ_(i=2)^n I_μ(X_i : X_0,…,X_(i−2) | X_(i−1))
      ≤ Σ_(j=1)^(n−1) δ_j,

where δ_j is the proved interface information bound for shell S_j. This is a comparison of finite measures, not autonomous evolution of a compressed shell. First define the kernels under the actual μ; using kernels of a different model silently would not give the identity. Pinsker gives TV ≤ sqrt(Σδ_j/2). For each 100 finite non-Markov test laws on five binary coordinates the direct entropy and chain-rule sum agreed, worst residual 3.89×10⁻¹⁶.

## Actual criterion for separated packets

On centered L² spaces of consecutive shell marginals, let ρ_i be the norm of the actual conditional expectation mapping a function of X_i to its expectation given X_(i−1). Centering is preserved. Under ν, composition of the kernels gives for bounded centered F(X_0), G(X_n),

    |Cov_μ(F,G)|
      ≤ ||F||₂ ||G||₂ Π_(i=1)^n ρ_i
        + 2||F||∞||G||∞ sqrt[(Σ_j δ_j)/2].

The covariance comparison uses that μ and ν have the same endpoint means. For fixed n and polynomial packet norms/interface sizes, collar width large enough or slowly growing at logarithmic tuning can make the second term smaller than any preselected cutoff power while physical collars shrink. A uniform ρ_i≤ρ_*<1 over shells spaced a fixed positive physical distance would supply exponential decay for these endpoint packets under the required limit controls. It has not been established. If only a smaller projected observable subspace contracts, one needs an invariant class or must control leakage at each step; the displayed operator product is for the full stated orbit spaces. Taking growing n or an infinite-volume limit needs its own accounting.

## A massless check of the criterion

For illustration only, take a free massless Gaussian scalar field in four dimensions with covariance C/|x−y|². Its normalized spherical average H_r on a sphere of radius r has variance C/r². For nested radii r<R, averaging the harmonic Newton potential gives Cov(H_r,H_R)=C/R²: the normalized outer shell potential is radial, harmonic and constant in the interior, with its value at zero equal to C/R². The same formula at r=R follows by integrability of the surface singularity. Thus the correlation is r/R, and the centered squares have correlation (r/R)² by Wick pairing. On fixed physical spacing h, even the latter test gives a lower bound (r/(r+h))² tending to 1 as r grows. The Gaussian radial averages themselves are exactly Markov, as their covariance has the multiplicative conditional factorization across a middle radius. So exact Markovity and absence of a uniform contraction can coexist. This is a scalar benchmark, not evidence about the compact Yang–Mills marginal.

**Next test:** find a first genuine estimate on the actual continuous orbit channel between two physical shells, or a specific low-momentum obstruction to bounding its norm by a uniform constant. Best use a source class that has explicit normalization and prove why it remains invariant or control leakage; do not re-derive sign or memory bounds in place of the unresolved physical transfer.