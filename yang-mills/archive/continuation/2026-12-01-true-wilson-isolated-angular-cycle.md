# A long isolated angular observation loses its physical information in the actual Wilson posterior

**2026-12-01. Exact conditional statement for the genuine Gaussian-augmented Wilson vacuum, observing only one cycle. Not a bound for the full angular network.**

The [forest result](2026-12-01-angular-wilson-posterior-cycle-quotient.md) eliminates pure gauge auxiliary directions exactly. The simplest nontrivial observation, one long simple cycle, admits an all-strength characterization even in the actual posterior. One must average the *paired history's common gauge orbit*, rather than setting the missing auxiliary edges to zero in the single-slice score.

## Exact conditional observation density

Let \(O=[(X,Y)]\) be the joint orbit of the two adjacent true slices under simultaneous vertex gauge transformations. Conditional on \(O\) the base pair is a representative rotated by Haar vertex gauges. This is the invariant orbit measure, not a product measure on physical orbits. Given the pair, \(g_e\) is independent Gaussian with mean \(\sqrt\beta(X_e+Y_e)\) and covariance \(I_4\). Let \(R_e=|g_e|\) and \(n_e=g_e/R_e\). At a fixed representative set
\[
 s_e=|X_e+Y_e|,\quad Z_e=(X_e+Y_e)/s_e,\quad \lambda_e=\sqrt\beta R_e s_e .
\]
If \(s_e=0\) the angular link is Haar and \(Z_e\) is immaterial. The radii of observed links have a law depending on the representative only through \(s_e\); conditioning on them leaves its common gauge uniformly distributed. Given the gauge and these radii, observed angles are independent central Wilson tilts around the rotated \(Z_e\)'s.

Now observe just the links of a simple cycle \(C\) of length \(\ell\), or its union with attached trees meeting it by one vertex per tree, and no outside auxiliary data. The tree leaves integrate out of the angular density by vertex Haar. The normalized density on the cycle angles relative to their product Haar is by character orthogonality exactly
\[
 1+\sum_{j\ge1}\Big(\prod_{e\in C} r_j(\lambda_e)\Big)
                  \chi_j(W_C(n))\chi_j(W_C(Z)),
 \qquad r_j(\lambda)=I_{j+1}(\lambda)/I_1(\lambda).
\]
Indeed each normalized one-link factor has character coefficient \((j+1)r_j\), and integration of the cycle vertex gauges imposes equal spins and removes one factor \(j+1\) per vertex. The class holonomy characters are unchanged by inverse orientation conventions. The formula permits arbitrary dependence of the true physical pair on the unobserved exterior, because its averaging is conditional on the **entire joint orbit**, not on a frozen independently sampled exterior. It does not apply to a cycle conditioned on all outside directions: those can carry relative vertex frames.

## Information bound at typical strength

For \(\lambda\ge0\), \(r_j\le r_1^j\) and \(r_1\le\lambda/(1+\lambda)\), as follows by comparison of the adjacent-ratio differential equations in the [earlier loop calculation](https://github.com/JeremyHennessy/Quantum-index/commit/51c3d596). Thus the absolute deviation of the density from one is bounded uniformly in the representative and angles by
\[
 M(q)=\sum_{j\ge1}(j+1)^2q^j=\frac{1+q}{(1-q)^3}-1,\qquad
 q=\exp[-\textstyle\sum_{e\in C}(1+\lambda_e)^{-1}].
\]
On the observed radial cap \(R_e\le K\sqrt\beta\), \(\lambda_e\le2K\beta\), so \(q\le e^{-\ell/(1+2K\beta)}\). The complement of this cap has true probability at most \(4\ell e^{-(K-2)^2\beta/4}\) for \(K>2\): each Gaussian mean has norm at most \(2\sqrt\beta\), and a union bound with the four-dimensional noise tail suffices. No typical alignment estimate is needed for this cap.

On the cap with \(\delta=M(e^{-\ell/(1+2K\beta)})\le1/2\), the angular likelihood conditional on any orbit and the observed radii is between \(1-\delta\) and \(1+\delta\). Bayes' formula shows that inserting the observed angles instead of only the radii changes the conditional expectation of any bounded physical test of \(X\) by at most \(2\|f\|_\infty\delta/(1-\delta)\) there. In averaged squared norm, including bad radii, the difference is bounded by
\[
 C\|f\|_\infty^2\left[\delta^2+\ell e^{-(K-2)^2\beta/4}\right].
\]
For a predetermined loop length proportional to \(a^{-1}\), at logarithmic tuning, the first term is superpolynomially small; by choosing the fixed cap constant \(K\) large, the second can be made smaller than an arbitrarily prescribed mesh power. This is a true isolated observation estimate at a physical loop length. It does not discard the information in the radii of that long loop.

The gain supplies no control for a connected set with overlapping cycles, conditional angular transport across a full spatial separator, or the true stress density. In particular one cannot apply the single-cycle estimate after freezing all other angles; the same gauge-invariance that gives the averaging here would then not act freely. The mass-gap bottleneck remains collective, not isolated-cycle attenuation.
