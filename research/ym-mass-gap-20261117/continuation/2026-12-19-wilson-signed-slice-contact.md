# Wilson time-slice integration: an extensive static signed component is exactly contact-only

December 19, 2026 UTC · Track A C/D1 · original periodic four-dimensional SU(2) Wilson law, all periods at least four, any finite positive β. No change of time step, period or source constant. The result decides whether the preceding static signed-star lower bound can itself certify nonzero propagation. It cannot: a dense fluctuation with a uniform static lower bound is invisible to the exact separated insertion.

## 1. Which source and which slice

Write V for the spatial site count. Let F_t be β/√V times the sum of all spatial plaquette deficits at t minus one half of each of the time-space plaquette deficits through [t−1,t] and [t,t+1]. Each deficit is 1−Re tr(U_p)/2. The half weights give each temporal plaquette total weight −1 when summing over t, so this is the time-reflection-symmetric slice representative of the original signed total plaquette anisotropy. It is not assumed to equal a physically renormalized stress trace.

Let P_t be conditional expectation given **all links except spatial links in slice t**, and put R_t=F_t−P_t F_t. This integrates the genuinely interacting spatial slice, with no decoupling approximation and no assumptions of small curvature or typical fields. P_t F_t retains its exact exterior value (including the temporal links); it is not averaged with respect to the exterior law. The Markov blanket consists of the spatial links at t±1 and temporal links in the two adjacent time intervals: all other factors in the conditional expectation cancel. In particular neither F_s nor P_s F_s sees a spatial link at t whenever the cyclic time distance d(t,s) is at least two.

## 2. Exact separated insertion, not comparison of individual positive terms

For every bounded observable G independent of the interior spatial links at t, E[R_t G]=0 exactly. This remains true against any product of such observables or any bounded change of exterior weight. In particular, at cyclic distance at least two,
\[
 \operatorname{Cov}(R_t,F_s)
 =\operatorname{Cov}(R_t,P_sF_s)
 =\operatorname{Cov}(R_t,R_s)=0.
\]
By exchanging t and s, the full original covariance at such times equals Cov(P_t F_t,P_s F_s). The conclusion also holds for pairwise separated multipart insertions: replace the marks one at a time; the replacement does not expand their temporal dependence. The global spatial dependence of the slice integral is not small or presumed local.

For the transfer interpretation, fix adjacent boundary spatial slices *and* adjacent temporal links, split boundary spatial potentials symmetrically, and write the two-step marked integral with the original two electric-layer weights and interior magnetic weight. The unmarked integral gives the denominator in precisely P_t. Replacing the mark by P_t F_t therefore gives the identical marked boundary kernel before integrating the temporal links. Inserting R_t gives the zero kernel, not just a small matrix norm; the statement survives the usual gauge projection, symmetric boundary normalization and original complementary heat. It holds before any limit or comparison of common thermal energies. This is conditional integration in the standard [Osterwalder–Seiler positive Wilson transfer setting](https://doi.org/10.1016/0003-4916(78)90039-8), not a new positivity theorem.

For a translation-invariant period N≥4, the full time covariance difference is supported at cyclic lags 0,±1, so its discrete Fourier polynomial has the form a+2b cos(2πk/N). One must allow b≠0; replacing this by an equal-time-only subtraction is not a consequence of conditioning. For an independent control, a periodic spin chain with equal-spin edge weight 3 and opposite-spin edge weight 1 has P_t X_t=2(X_{t−1}+X_{t+1})/5. Exact enumeration at periods 4–12 verifies all separated correlations agree while adjacent covariance changes. At those separations the residual kernels, not the full physical kernel, vanish.

## 3. The exact eliminated piece need not be small: weak lower bound 1/20

Select an independent set I of at least V/5 spatial links in one fixed orientation in slice t. Their shared-plaquette graph in the slice has maximum degree four: only shifts by ±1 in either of the two transverse *spatial* coordinate directions can share a face there. A time-space plaquette cannot contain two distinct selected links at the same t. Condition on the complement of I; the actual Haar conditional factorizes over I and each signed one-link tangent projection is centered in that conditional law. They are orthogonal even before averaging the common exterior. Their sum with factor 1/√V is a subprojection of F_t orthogonal to everything measurable outside I and therefore also to P_t F_t. Thus the full slice innovation satisfies
\[
 \|R_t\|_{2}^{2}\ge \frac1V\sum_{e\in I}\mathbb E[\|L_{B_e} F_{c,e}\|_{2,B_e}^{2}].
\]
Here the incident coefficients are (1,1,1,1,−1/2,−1/2), with mean 1/2 and squared contrast 3. The uniform actual Wilson star theorem gives liminf at least 3/12=1/4 for each such link. Consequently
\[
 \liminf_{\beta\to\infty}\inf_{\Lambda,t}\|R_t\|_2^2\ \ge\ \frac1{20}.
\]
This lower bound uses the preceding [nonconstant-coefficient native Wilson star theorem](2026-12-19-wilson-signed-star-projection.md), not an assumption that dynamics shares its local fluctuation scale. The exact vanishing boundary kernel is independent of this lower bound and holds at each finite β. Neither conclusion requires uniform division by perimeter-attenuated Wilson loops, assuming rare fields contribute negligible relative errors, or discarding coherently aligned/exceptional configurations.

## 4. Consequence and decisive next test

A proof cannot spend the static 1/20 as nonzero physical spectral weight. It also cannot read the exact separated equality as decay: the *complete* interacting retained means on the two boundaries determine the same separated signal, including any logarithmic tail or hidden neutral weight. The conditional-integration identity also holds in a free Maxwell comparator for time-local gauge-fixed physical variables; it cannot distinguish mass generation. The fixed-time equality is not a below-first-harmonic bound, a continuum identification of this anisotropy source with the stress trace, or a mass-gap proof.

The justified reduction is to analyze the actual signed two-step boundary mark and its subsequent neutral propagation, without spending a single-slice variance bound or proving bounds on separately conditioned spectral terms. This is exact even for dense spatial integration. The next decisive step is an interacting quantitative estimate on that retained kernel, using the genuine boundary-to-boundary mixed dependence, and an independent demonstration of any needed continuum/source comparison.

[Exact replay fixture](verify-wilson-slice-contact-2026-12-19.mjs): 129,521 checks for wrapped time dependence, signed contrast and exact finite-chain conditional moments, including nonzero adjacent changes. This checks support/rational identities and the negative control; it is not a Wilson simulation or external review.
