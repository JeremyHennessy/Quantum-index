# The pinned light estimate does not control the missing boosted trace moment

2026-12-01. Research branch only. This does not prove any new invariant-mass suppression for Wilson theory.

## What the checked Lean estimate actually costs

At the assessment pin [3456e5e7](https://github.com/yang-mills-group/OpenAI-YM-20261028/tree/3456e5e75cf8d4cd558955a5c7638fba2d68f464), [Light.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Light.lean#L34-L77) bounds the odd time-averaged position commutator by its total positive measure budget M+N on a spatial ball of radius R. Its spatial Fourier probe costs u³ and its energy pulse is bounded below on the shell (u/2,u] by a constant times u. Thus the output is a shell bound C R³(M+N)u², as in [the dyadic sum and compact-word theorem](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Light.lean#L188-L207). The radius 4r+1 in [Polynomials.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Polynomials.lean#L124-L141) follows from a joint coordinate support box containing the word and its adjoint. These are compact-word results; the annular spectral projection and inverse Fourier multiplier are not compact space-time smears.

For the boost of a fixed compact parent word, the two squared vector norms are unchanged by [boost covariance](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/EveryPhase/Polynomials.lean#L55-L66) and the adjoint transformation. One can use a radius O(t), where t is the exponential of rapidity, in the explicit support-box proof. The resulting coefficient is O(t³), not a uniform bound supplied by this argument. This is an upper estimate on the coefficient one can use, not a lower estimate on what is necessary. Even a hypothetical improvement to a uniform constant in the u² estimate would not settle the missing moment, as the following calculation shows.

## The exact boost-envelope scale in the actual scalar annulus

Use the cut and Ward scalar density from [the preceding test](2026-12-01-first-missing-trace-moment-boosted-test.md): 1 ≤ r ≤ 2, 0 < s ≤ 1, E=√(r²+s), and η proportional to r⁴/(9s²) times σ(ds)d³k/(2E). Set λ(ds)=s⁻²σ(ds) on (0,1], finite by Ward, and write Λ(x)=λ((0,min(x,1)]). In this annulus the radial density with respect to dr and normalized angle is bounded above and below by absolute positive constants times λ(ds). The claim also holds in the mixture, by integrating the η measures first. For boost t≥1 in one fixed spatial direction, set z=cosθ, y=1−z, and
\[
 H_t = \frac t2(E-r)+\frac{E+r}{2t}+\frac{r(t-t^{-1})}{2}y,\qquad
 B(u)=\sup_{t\ge1}\eta\{0<H_t\le u\}.
\]
Rotating the direction gives the same result. Since E+r≥2r, H_t≥1/t. For u<1/2 the event requires t≥1/u, s≤2(E+r)u/t ≤ 9u/t, and 0≤y≤3u/t (use t−1/t≥3t/4 and r≥1). The angle variable y has uniform law on [0,2]. Hence for each t the event has mass at most C(u/t)Λ(9u/t), giving B(u)≤C u²Λ(9u²). Conversely choose t=8/u. For s,y≤u²/64, the three nonnegative terms in H_t are bounded by u/32, 5u/16 and u/8 respectively (even these looser bounds suffice). The cap y≤u²/64 then contributes exactly u²/128 of the sphere. Therefore
\[
 c\,u^2\Lambda(u^2/64)\ \le\ B(u)\ \le\ C\,u^2\Lambda(9u^2).
\]
The calculation checks 27,060 radial and shell grid points at the cap endpoint by the cancellation-safe formula; the largest H_t/u is less than 0.391 (the geometric inequalities, not the grid, prove the bound).

In particular the *actual* Ward bound already implies B(u)=o(u²), uniformly in all these boosts, since λ has finite mass on (0,1] and no atom at zero in this restriction. If a compact smear g with |ĝ| bounded below on the annulus is used as in the preceding note, the projected cut vector is a bounded translation-commuting contraction up to a constant of the parent vector. Applying the unitary boost to both preserves the spectral-domination inequality in the corresponding boosted energy cuts. This comparison alone gives no exponent beyond the directly proved envelope.

## Where a successful bound would have to improve

Layer cake gives finiteness of ∫ s⁻¹/² λ(ds) if and only if ∫₀¹ Λ(x)x⁻³/² dx is finite, with an inessential finite total-mass term. Rescaling x by fixed constants and putting x=u² gives the exact test
\[
  G^{(3)}(0+)\text{ finite in magnitude}
  \quad\Longleftrightarrow\quad
  \int_0^{1/2} B(u)\,u^{-4}\,du <\infty ,
\]
where G is [the subtracted trace transform](2026-12-01-pinned-trace-spatial-analyticity-threshold.md). A uniform O(u^(3+ε)) bound suffices; at cubic order an integrable logarithmic improvement (for example O(u³/log(1/u)^(1+ε))) suffices. Neither a uniform O(u²) nor o(u²) is enough. Even O(u³) without a summability improvement is not enough: take Λ(s)=√s on (0,1]. This last test corresponds to λ(ds)=ds/(2√s), has B(u) of exact cubic order, and misses the inverse moment logarithmically.

The previously used comparator λ(ds)=ds/[s(1+log(1/s))²] gives B(u) of order u²/log(1/u), satisfies the uniform little-o estimate, and still has a divergent missing moment. The comparator is compatible with positivity, locality, and conservation at the two-point level: realize a generalized free scalar φ with this finite Källén–Lehmann measure, and take the identically conserved local improvement tensor I_{μν}=(g_{μν}□−∂_μ∂_ν)φ/3 in signature (+---). Its trace is □φ, with σ=s²λ, and its 00 density is exactly the r⁴/9 weighted measure. Locality follows from the positive superposition of massive Pauli–Jordan commutators, whose support stays in the causal cone, and differentiation preserves it. See [Dütsch and Rehren, §2](https://arxiv.org/abs/math-ph/0209035) for the generalized-free construction. This is **not** a counterexample to the full normalized stress charge Ward identity: an improvement tensor is not the generator of translations of φ. It does not represent the pinned Wilson hierarchy, its OPE, or its stress flux. The negative conclusion is specific to the total-energy/light estimate and the conserved two-point structure.

## Decision

Close the compact-word norm/radius route as a route by itself, including the variant that merely improves its boost constant. The [assessment's normalized stress flux identity, §7.1](https://alexisdpc.github.io/yang-mills/references/assessment-1-2026-11-10.pdf) is stronger than the separate two-point conservation input. Next check whether an identity with a second or third genuine insertion, or a Wilson-specific cancellation before taking the boost family, bounds the near-null spectral weight with the required integrable gain. Fixed-boost continuum convergence is not uniform in t. No cubic improvement, third derivative or gap is established here.
