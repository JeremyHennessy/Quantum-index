# Actual Wilson star averaging leaves a uniform fraction of neutral collective variance

December 2, 2026 UTC. First test under the neutral collective dynamics mandate. This is a nonperturbative lower bound for **true bare Wilson** latent short-cycle information, including certain physical cut tilts. It rules out killing that component by central-link or radial averaging alone. It is not a lower or upper bound on long-distance covariance, the continuum trace, or the mass gap.

## Actual normalized state left over after the central link is integrated

Work on a nondegenerate periodic four-dimensional native page with the usual Wilson price and beta>=1. At a bare link e write q_1,...,q_6 for the six unit quaternion staples with the common oriented e endpoints. Write S=sum q_j, s=|S|. The normalized local neutral energy is X_e=beta sum_(p containing e)(1−w_p) with w_p the real plaquette traces, so X_e=beta(6−U_e·S). The dot product is the real quaternion inner product. Given its exterior the true e heat bath is vMF with concentration beta s. Its conditional mean is the gauge-invariant quantity

    Z_e=E[X_e|outside e]=beta(6−s r_(beta s)),

where r_kappa is the scalar vMF mean. This is a function of genuine short relative loops, since s²=6+2sum_(i<j) q_i·q_j and q_i·q_j is the real trace of their relative closed path. No bare source is replaced by an independent Gaussian. We work either under the ordinary law or under any nonnegative integrable exterior density with positive normalizer that ignores the central e link and all stipulated private far links below. A true physically normalized positive cut tilt h(B)² qualifies when these active links are all off the complete cut B. All involved one-link conditional specifications are unchanged.

## One actual retained mode variational lower at an arbitrary exterior

Each staple q_j has a distinct private far parallel link f_j, the link parallel to e on the opposite edge of its own plaquette. No other staple depends on this edge (use the ordinary padded nonwrapping geometry). Given all raw links except f_j, its true conditional law under the chosen tilt is still vMF, concentration kappa_j at most 6 beta. The map f_j→q_j is a Haar isometry of the quaternion sphere with fixed transport factors and optional inversion. Put S_0=sum_(i≠j)q_i, s_0=|S_0|; this is fixed outside f_j. On s_0>=1 let x=q_j·(S_0/s_0), so s=sqrt(1+s_0²+2s_0 x).

The one-link law has Var(x | outside f_j)>=c/(1+kappa_j)² in **every** unit direction, even for nonaligned conditional centers. To see this, in center coordinates y=1−Re W its density is proportional to exp(−kappa_j y)sqrt(y(2−y)). Two disjoint fixed windows in (1+kappa_j)y in [1/8,3/4] have uniformly positive mass, giving radial variance of order at least (1+kappa_j)^(-2). The three transverse variances are E[y(2−y)]/3>=c/(1+kappa_j), and the cross covariances vanish by isotropy. The limiting case kappa_j=0 is Haar. This is the actual single-link conditional angular estimate, not an assumption about favorable center directions.

The response s r_(beta s) varies nontrivially with the private loop angle. For s>0 its derivative in x is

    (s_0/s) [r_(beta s)+beta s r'_(beta s)] >= c beta s_0/(1+beta s) >= c',

on s_0>=1. Here r' is a variance, and r_kappa>=c kappa/(1+kappa) follows from r_0=0, positive uniformly bounded-below derivative on the compact interval [0,1], and monotonicity above 1. The derivative lower extends through s=0 by continuity of the chord-squared functional, or by r_kappa~kappa/4 from the Haar variance. Because the whole interval has this slope lower, comparing two independent conditional x draws gives

    Var(Z_e | outside f_j) >= c beta² Var(x | outside f_j) >= c'

on the outside-measurable event s_0>=1. A fixed choice of j need not have that exterior condition, but deterministically

    (1/6) sum_j |S−q_j|² = 1 + (2/3)|S|² >= 1.

At least one pivot therefore has s_0>=1 at every configuration. Apply total variance for each deterministic j and then average its lower bound over the six possible pivots (no adaptive conditional sampling). It follows that Var(Z_e)>=c_*>0 **uniformly** even under an allowed physical positive cut tilt. This is not a probability estimate requiring typical staple alignment.

## Signed collections, and a fixed fraction of the full variance

Take any finite spatially separated packing of these star footprints, such that (i) each central link and each of its six far pivots is private to its marked star; (ii) no ordinary Wilson face touches active links of two different marked stars. Fixed large lattice spacing between footprints is enough. For each deterministic assignment of one far pivot per star, condition on all other links. The chosen pivots have independent true heat baths given that conditioning, and the corresponding Z_e each depends only on its own pivot. It follows that for arbitrary deterministic signed weights c_e their conditional variance contributions add with weights c_e². Average the resulting lower over deterministic assignments, and use the pointwise six-staple inequality separately at each star. This yields

    Var(sum_e c_e Z_e) >= c_* sum_e c_e².

This proof does not assert independence of the latent means Z_e. It bounds their full collective variance despite any signed linear combination.

Now condition instead on the exterior of the **central** links. The true heat baths again factor and E[X_e|central exterior]=Z_e. The conditional radial remainder has variance

    Var(X_e|central exterior)=(beta s)² Var(Re W_(beta s)) <= C,

using the same Haar radial density and its upper second centered moment C/(1+beta s)²; this includes s=0. For instance the upper moment follows by integrating y² against that exact scaled radial density. Therefore in the same true tilted law

    Var(sum c_e X_e) = Var(sum c_e Z_e)
                           + E sum c_e² Var(X_e|central exterior)
                     <= Var(sum c_e Z_e)+C sum c_e².

For every nonzero coefficient vector, at least the absolute fraction c_* /(c_*+C) of its variance is retained in the latent means, uniformly in beta, number of packed stars, period, cutoff and allowed tilt. The radial residual has no cross covariance between distinct stars, even without averaging over the far pivots. In particular for different marked stars Cov(X_e,X_f)=Cov(Z_e,Z_f) exactly. No sign or nonzero value is asserted for that off-diagonal term.

This establishes a cutoff-uniform actual obstruction: the latent collective sector cannot be discarded as a vanishing residual even when all its central-link radial fluctuations are paid. It tests complete finite bare correlations for these probes under their stated normalized physical weights, not the complete stopped Ward trace. The nonzero local diagonal and variance fraction do not establish long-distance neutral transmission, or any continuum covariance after physical smearing. The next decisive input remains an interacting *off-diagonal* bound for the actual latent neutral short-cycle means in a qualified scale and the remaining components of the full scalar source. No Maxwell, soft-log or hidden-spectrum exclusion follows. Independent internal check and [1,224 six-staple and compact angular-variance checks](2026-12-02-verify-neutral-star-variance.mjs); not formal or external validation.
