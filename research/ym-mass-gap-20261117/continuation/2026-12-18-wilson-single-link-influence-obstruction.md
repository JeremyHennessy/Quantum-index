# Exact weak-coupling obstruction to one-link Wilson contraction

December 18 UTC · Track A, with a scoped Track B comparison. Work with unmodified four-dimensional periodic SU(2) Wilson Haar weights, all side lengths at least four, \(\beta\sum_p \frac12\Re\operatorname{tr} U_p\). This is a worst-boundary conditional result, not a statement that typical Wilson configurations are nonmixing.

## Proposition

Let \(c_{ef}(\beta)\) be the supremum total variation distance of the conditional law of link \(e\) when the exterior varies only at \(f\). Each \(e\) has eighteen distinct neighbors \(f\) sharing a plaquette. For every such \(f\), there are actual exterior link configurations with conditionals
\[
  d\mu_{\pm}(U)=Z_\beta^{-1}e^{\pm\beta\,\Re\operatorname{tr}U/2}\,dU,\qquad
  1-\|\mu_+-\mu_-\|_{\mathrm{TV}}=\Theta(\sqrt{\beta}\,e^{-\beta}).
\]
In particular \(0\le18-\sum_f c_{ef}(\beta)\le C\sqrt{\beta}\,e^{-\beta}\) for \(\beta\ge1\), uniformly in the box. The same distinguishing event can be chosen to be the positive trace of an **unchanged closed plaquette**, not a gauge-coordinate test.

## Actual non-Abelian conditional, not an artificial transition

The six plaquettes through a directed link give six directed return paths (staples) with three edges each. In the four-dimensional rectangular torus with sides at least four their eighteen underlying links are distinct: the parallel opposite links have spatial displacement \(\pm\hat\jmath\), and each perpendicular direction has distinct links at the two endpoints. The orientation map on any one edge of a return path is either identity or inversion. Thus the eighteen links let us realize any six independent SU(2) staple values, with all other links identity. The conditional exponent, using the compatible return convention, is \(\beta\Re\operatorname{tr}(U\sum S_p)/2\), with no further plaquette factors depending on \(U\).

Put the selected staple at \(+1\) and put the remaining five at \(1,-1,1,q,q^2\) with \(q=\cos(2\pi/3)+\mathbf{i}\sin(2\pi/3)\). Their sum is zero because \(1+q+q^2=0\). Reverse the center sign of the given neighbor \(f\), not of \(e\). Since each return path uses distinct links, exactly the selected staple changes to \(-1\), no matter its orientation at \(f\). One of the other staples is identity and stays so; the test \(\{\Re\operatorname{tr}(US_p)>0\}\) for that actual closed plaquette therefore reads \(\{\Re\operatorname{tr}(U)>0\}\) in both exteriors. All finitely many exterior assignments lie in the full support of the finite positive Wilson law; by continuity they can be approached by positive-measure exterior neighborhoods, so taking essential suprema instead does not repair the bound.

## Exact overlap and check from the class-density marginal

The normalized Haar coordinate \(x=\Re\operatorname{tr}(U)/2\) has density \((2/\pi)\sqrt{1-x^2}\) on \([-1,1]\) by uniform surface measure on the unit quaternion sphere. The likelihood ratio depends only on \(x\) and crosses one only at zero; hence even the single closed-plaquette sign achieves the full TV distance of this pair. In the convention TV \(=\sup_A|\mu_+(A)-\mu_-(A)|\), the overlap is exactly
\[
   \frac{2\int_0^1 e^{-\beta x}\sqrt{1-x^2}\,dx}
        {\int_{-1}^1 e^{\beta x}\sqrt{1-x^2}\,dx}.
\]
The numerator is \(\Theta(\beta^{-1})\): bound the square root by one above and integrate over \([0,1/(2\beta)]\) below. The denominator is \(\Theta(e^\beta\beta^{-3/2})\): set \(y=1-x\), use \(\sqrt{y(2-y)}\le\sqrt{2y}\) above, and restrict to \([0,1/\beta]\) below. A separate asymptotic check by dominated scaling gives numerator \(\sim 2/\beta\), denominator \(\sim e^\beta\sqrt{\pi/2}\,\beta^{-3/2}\), hence overlap \(\sim2\sqrt{2/\pi}\sqrt\beta e^{-\beta}\). Row entries outside the eighteen sites vanish, so summing the witnessed differences and the trivial \(c_{ef}\le1\) proves the assertion. This proof does not assert the witness maximizes an individual entry at finite \(\beta\).

## Relevance to the absolute source and to priority

At strong coupling, the previous rooted cluster proof with the same probes **but without subtracting the twisted partition** keeps every cluster through both marks. Its support still has size at least their graph distance (no required wrapping area), giving \(C_b e^{-c\,d_{\rm time}}\) for the unchanged connected rest readout, uniformly in volume by spatial summation. This is the classical strong-coupling mechanism, not a new gap theorem. [Osterwalder–Seiler (1978)](https://doi.org/10.1016/0003-4916(78)90039-8) treat the strong-coupling lattice theory with positive transfer. [Park's strong-coupling preprint](https://zenodo.org/records/24363113) already states a stronger full finite-volume transfer-spectrum conclusion in its own small-\(\beta\) range, uniform also in group rank. Neither the rooted-correlator reuse nor that theorem supports originality for a strong-coupling gap. This note addresses a different question: whether uniform single-link TV contraction can extend to the weak-running regime, not whether a stronger block or weighted mechanism exists. Priority of the explicit quantitative obstruction is unclaimed; no manuscript theorem was replaced.

No enlargement of the old cluster polydisc via a worst-boundary single-link Dobrushin estimate can reach the weak trajectory. In fact for sufficiently large \(\beta\) the matrix has all row sums above one; changing arbitrary positive site weights cannot make its weighted supremum norm less than one, by evaluating the row of minimal weight on each finite torus. This leaves possible **averaged** and source-weighted mechanisms; it neither proves weak-coupling propagation nor makes these particular exteriors carry positive weight in any continuum limit. The Maxwell and hidden-mode controls are consistent: conditional failure is not evidence of a gap, and twist-insensitivity remains unrelated to the absolute neutral response. The center-even, stress-normalized, matched two-time propagation remains the unpaid estimate. Next test conditional boundary variation with a Wilson-law-weighted signed two-marker bound, rather than worst-boundary mixtures, and keep the exterior covariance term.

[Fixture](verify-wilson-single-link-influence-obstruction-2026-12-18.mjs): 2,664 exact arithmetic and incidence checks across three periods, four directions, positions on and off the seam, and all eighteen one-link changes. The overlap is proved analytically; this is not numerical TV estimation or external review.
