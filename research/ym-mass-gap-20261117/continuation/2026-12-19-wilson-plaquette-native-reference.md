# The actual Wilson plaquette retains a finite conditional linear component

2026-12-19 UTC · Track A C/D1 · native isotropic compact periodic SU(2), all lattice sides at least four. This lower bound concerns one original plaquette in thermal normalization. It is a falsification of replacing it by centred even marks, **not** a mass bound or an infrared lower bound.

Let p be a plaquette, choose two of its links as the inner pair, and let B₂ be their complement. Set F=β(1−Re tr U_p/2). In the good pair chart of the [bounded mode-centred comparison](2026-12-18-wilson-mode-centred-pair.md), let L_{B₂} be the orthogonal projection in conditional L² onto the span of the six centred, β^{1/2}-scaled tangent coordinate functions of the two links at their actual conditional mode. Set L_{B₂}=0 when the good pair chart is unavailable. It annihilates constants and its squared norm does not depend on the orthonormal tangent frames. Then uniformly in the torus and selected plaquette/pair,
$$
  \liminf_{β\to\infty}\ \inf_{\mathrm{torus},p,\mathrm{pair}}
  \mathbb{E}_{B_2}\big[\|L_{B_2}F\|^2_{L^2(\mu_β(\cdot\mid B_2))}\big]
  \ \ge\ \frac{20}{147}.
$$
This is an actual compact Wilson contribution, not a computation under a deterministically displaced Gaussian measure. The point is that **resampling just the other two genuine links of the same plaquette carries a random exterior shift of thermal size**, even without any coherent far-exterior shift.

## 1. Native four-link chart, with the actual outer law

Condition first on B₄, the complement of all four links of p. The only plaquette incident to more than one of those four links is p itself. Each link has a sum of five unit quaternion staple fields from its unshared plaquettes. In oriented variables the exact exponent divided by β is
$$
   \sum_{i=1}^4 a_i\cdot u_i + \operatorname{Re}(u_1u_2u_3u_4).
$$
Inverses from the chosen base orientation are absorbed into the uᵢ and aᵢ. Conditional under the **original** Wilson law, this density is with respect to four Haar factors. The sum of the 21 original incident plaquette deficiencies has mean O(log(2β)/β), by the established cap lower bound on Z and translation invariance for each orientation. If the 21 deficiencies sum to at most δ, the current tuple's product is within O(√δ) of 1, and aᵢ/5 is within O(√δ) of its link. Alter one oriented link by a right factor so the reference product is exactly 1, at a cost O(√δ). Use unit gauge transformations at the four vertices to make that whole flat tuple identity. Thus there exists a frame with all aᵢ within O(√δ) of 5 times the identity. This is an exterior-measurable existence condition, since it only asks for a flat reference close to the staple fields; it holds with probability 1−O(log(2β)/(βδ)). One may choose a measurable approximate minimizing reference on the compact flat-tuple set. No conditioning on the sampled good plaquettes is used in the definition of the conditional law.

At the ideal parameters aᵢ=5 times identity each term has an individual absolute maximum attained simultaneously only at the all-identity tuple. The negative Hessian there, using oriented tangent coordinates in a common gauge, is (5I₄+11ᵀ)⊗I₃: the shared plaquette contributes |Σxᵢ|²/2 to the deficiency. Relabel to put the two chosen links first; the Hessian is permutation symmetric regardless of their order in the group product. For nearby parameters the compactness/negative-Hessian argument gives an actual unique mode and uniform exponential localization. In actual-mode geodesic coordinates Z/√β, the 12-dimensional scaled law converges in weighted total variation on good exterior sequences to that Gaussian. To check the weighted version, interpolate the exact and quadratic exponentials under e^{-c|Z|²} with the third-derivative bound β^{-1/2}C|Z|³; multiply by any fixed polynomial weight. The exponentially small mass outside the chart, after the β^{-6} normalization and any fixed powers of β, still vanishes. Analytic Haar terms are O(β^{-1}). Choose δ=β^{-1/3}, so these are uniform results on exteriors with probability tending to one. In particular (Z₃,Z₄) are the true outer conditional marginal coordinates, not independently drawn tangent fields.

## 2. Conditioning draws a genuine relative reference shift

Let h(z₃,z₄) be the ordered plaquette product when the outer two links have geodesic displacements zᵢ from the four-link maximizer, and the two inner links are at their own conditional maximizer for those outer values. This map is C² on a uniform fixed-radius neighborhood of z=0 for good B₄: the inner Hessian stays strictly negative and global maximizers stay in the same chart. At z=0 the inner choice is exactly the four-link maximizer's inner component. Use a fixed based tangent frame after the exterior gauge choice and the principal group logarithm near 1.

At the limiting flat reference, each inner stationarity equation is 5xᵢ+x₁+x₂+z₃+z₄=0, so its linear response is −(z₃+z₄)/7. The derivative of log h is therefore (5/7)(z₃+z₄). On every fixed scaled outer ball, putting d_β=√β log h(0,0), one has uniformly
$$
 \sqrtβ\log h(Z_3/\sqrtβ,Z_4/\sqrtβ)
   =d_β + (5/7)(Z_3+Z_4) + o(1).
$$
Taylor expansion uses smooth derivatives converging to the limiting ones and O(β^{-1/2}|Z|²) remainder; it does **not** assert that d_β itself goes to zero or is bounded. The four-link inverse Hessian in one colour is (I₄−11ᵀ/9)/5, giving Var(Z₃+Z₄)=14/45. Thus the limiting three-colour reference fluctuation is a centred Gaussian with covariance (10/63)I₃. The mode expansion is only asserted uniformly on each fixed scaled ball; take these balls outward after the conditional-law limit. It survives even if the larger exterior has no deterministic imbalance.

## 3. Signed component of the unchanged local marker

For any fixed B₂ arising on one of those bounded balls, write the actual pair's scaled tangent fluctuation as x∈R⁶, centred at its true mode before taking conditional means. Taylor expansion in the round chart gives
$$
 F(x)=F(0)+\sqrtβ\ell\cdot x +\tfrac12 x^THx+R(x),
 qquad \|R\|_{L^2(\mu_β(\cdot\mid B_2))}=O(β^{-1/2}),
$$
with uniformly bounded H. Outside the chart use F≤2β and the exponentially small probability. Each link separately parametrizes the product by a round isometry, so |ℓ|²=2 sin²θ, θ=|log h|. Near the flat reference in oriented frames, if √β log h converges to k, then √βℓ→(k,k) because the gradient of 1−cos|y| is y+O(|y|³), and the product-log Jacobian in both link directions tends to identity. The exact pair law is asymptotically even in its mode coordinates (including moments through degree four), its covariance tends to Q₂^{-1}⊗I₃ with Q₂=5I₂+11ᵀ, and the centred quadratic projection onto linear functions is o(1) by the vanishing Gaussian third moments and uniform positive marginal covariance. Thus
$$
  \|L_{B_2}F\|^2
      = \operatorname{Var}(\sqrtβ\ell\cdot x)+o(1)
      \longrightarrow (2/7)|k|²
$$
when √βℓ stays bounded. If |d_β|→∞, on every fixed outer ball √β|ℓ| grows uniformly without bound (θ→0 but √β θ→∞). The pair covariance has a uniformly positive lowest eigenvalue there, and the triangle inequality with the bounded quadratic and small remainder gives divergence of the projected norm, rather than relying on an additive bounded-coefficient Taylor limit.

For a sequence of good B₄, if the conditional expectation of the squared projection has a finite liminf, pass to a corresponding subsequence. The divergent-centre case is impossible because a fixed outer ball has uniformly positive probability. Otherwise pass to a finite limit d of d_β. Integrate first over an arbitrary fixed outer ball, where the displayed limit and bounds are uniform along that subsequence, using nonnegativity to ignore the complement. Taking the balls to infinity gives a liminf at least
$$
   (2/7)\mathbb E|d+(5/7)(Z_3+Z_4)|²
   =(2/7)|d|²+20/147\ \ge\ 20/147.
$$
The same sequence argument makes the lower bound uniform on the shrinking good exterior sets; their original-law probabilities tend to one. This establishes the stated bound without a union estimate over ancestries, with neither a rarity division nor an assumption that the larger exterior is centred.

## Scientific consequence and limits

The previous 1/36 conditional even gain cannot be inherited automatically by the actual single-plaquette marker: the first-degree component approaching the 1/6 Gaussian channel can carry order-one weight under its true outer distribution. That lower bound is on the squared local projection, not on a cross-observable covariance; it proves neither a 1/6 ambient contraction obstruction nor that a signed complete stress combination cannot cancel it. The calculation's Gaussian mechanism also holds for transverse Maxwell, so it does not establish mass generation. It does not control the physical low-energy scalar stress source, separation/coherent common means, long-time transfer, dense state coverage, the inverse moment, or any mass gap. The next question is a cancellation in the unchanged **signed** source, not a stronger version of the centred-marker coefficient.

For precedent, [Chatterjee's weak-coupling free-energy setup](https://arxiv.org/abs/1602.01222) uses local Gaussian structure for thermodynamic free energy. No originality is claimed for the Hessian, Gaussian regression or Laplace method. The readout here is a different comparison: a uniform local lower bound on the first-degree projection of the original native compact plaquette under its own nested exterior law. [Exact fixture](verify-wilson-plaquette-native-reference-2026-12-19.mjs): 2,037 rational Hessian, regression and variance checks; not a numerical Wilson simulation or peer review.
