# Actual overlapping plaquette observations admit a signed physical disagreement tail

2026-12-02 UTC. This applies the [two-marker high-disagreement estimate](2026-12-02-both-actual-marked-covariance-pieces-relative-tail.md) to **actual observed plaquette scalars**, not only disjoint raw bundles. No identification of the entire covariance with a high-gap contribution is asserted.

Fix the actual earlier field and selected tags. On any simple loop C, move the deterministic center factors to the end of the noisy word, conjugating independent central noises by deterministic prefixes and using inverse draws as needed. Let A_C=|H_C(V)−H_C(Q)| for the two exact holonomies, and v_C=Σ_(e∈C)(1+λ_e)^−1. There are absolute c,K>0 with

    E[exp(c A_C²/v_C) | earlier record] ≤ K.

Indeed the conditional expectation martingale of the product is its revealed product times the remaining scalar means. Each increment is an orthogonally rotated centered W_e−r_e, times a scalar of magnitude at most one. The actual radial bound gives centered sub-Gaussian moment generating functions with variance scale C/(1+λ_e) uniformly over real unit directions: symmetrize with a fresh copy, bound the even moments from the radial Gaussian tail, and sum the even series. The four-coordinate conditional product bound then gives the norm concentration around its true mean. The latter differs from identity by at most C v_C since 1−r_e≤C/(1+λ_e). For v_C≤1 this is absorbed in its square-root scale, and for v_C≥1 compact diameter two suffices. The estimate is uniform over actual nonflat earlier inputs and selected tags.

Let Y now be just the common actual observed real loop traces Re H_C(V) (possibly with extra observations inside the buffer). Draw two genuine earlier records conditionally independently given Y. Restore the raw outputs *separately* per arm using the true conditional version given its earlier record and Y. Each whole arm then has its original forward law; raw output equality is not assumed. For d_C=|Re H_C(Q_1)−Re H_C(Q_2)|, equality of the observed scalar gives d_C≤A_(1,C)+A_(2,C).

Choose deterministic weights w_C≥0 with Σ_(C containing e) w_C≤1 for each edge. Cauchy across the two entire arms and d_C²≤2(A_(1,C)²+A_(2,C)²) reduce to a one-arm exponential estimate. In each genuine arm condition on its full earlier record and apply the [fractional product Hölder inequality](https://doi.org/10.1214/aop/1176989534) to the independent central noise slots. Here it follows by iterating ordinary Hölder one edge at a time with a constant factor filling unused weight. It gives, for small universal c',

    E[|F_1G_2| exp(c' Σ_C w_C d_C²/v_C)]
      ≤ ||F||₂ ||G||₂ K^(Σ_C w_C).

For the same-arm product use ||FG||₂ in place of these two factors if that is available. More importantly, for actual physically normalized bare F,G in the **qualified separated opposite-half geometry**, exactly project the signed sources onto their complete bare separators before taking absolute values in any marked expectation. In the crossed terms the norms are the two separately reflected physical norms, and in the same-arm terms project the signed product FG, whose squared norm is the actual separated reflected four-point. This uses the previous [full replica decomposition](2026-12-02-both-actual-marked-covariance-pieces-relative-tail.md); all raw restoration variables relevant to the mark must be behind the same buffer. Finner is used only on genuine one-arm forward noises after Cauchy, not on dependent posterior observations.

For any deterministic family and event d_C≥u_C for every marked loop, the signed contributions in both actual replica terms are bounded by the respective physical norm times

    exp(−Σ_C w_C [c' u_C²/v_C−log K]).

In particular for a family of distinct **actual touching elementary plaquettes** in four dimensions take w_C=1/6 (at most six faces per unoriented link), and v_C=4/(1+λ) at the common stage penalty. This replaces the requirement of disjoint raw pairs by bounded actual overlap, and uses only gauge-invariant shared measurements. Selection of the marked family must be fixed or cost an independently justified union bound. At long raw perimeter v_C is large and there is no uniform small-error conclusion from this formula.

This is a true marked high-disagreement estimate at fixed native stop. It does not bound the low-gap part, prove the full normalized stopped or forced expression must contain these marks, control central overlapping-source geometry, or remove the latent neutral means. No first missing moment or mass gap. The exponential test remains compatible with coherent flux, Maxwell, perimeter loss, rare relative amplification in unqualified geometries, and hidden or logarithmically improved gapless spectra. Independent internal check and [512 finite arithmetic checks](verify-overlapping-plaquette-posterior-tail.mjs); not formal or external validation.
