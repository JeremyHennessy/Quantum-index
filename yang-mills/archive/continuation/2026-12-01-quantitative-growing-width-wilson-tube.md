# A simultaneous growing-width window for the open cubic Wilson transfer

**2026-12-01. Actual open cubic section times a long axis. Quantitative, but microscopic in the tuned continuum.**

The [fixed-section spectral limit](2026-12-01-open-cubic-wilson-tube-soft-singlets.md) does not permit arbitrary simultaneous growth. The same gauge-projected saddle can nevertheless be controlled with explicit width losses. A crude global localization already proves the inverse-width asymptotic along \(w\to\infty,\ w\le \beta^{1/40}\). This is not a window of fixed positive physical width.

## Two global localization inequalities

Use the coordinate tree of monotone root paths on a \(w^3\) spatial cube (with \(w\) steps per side) and let \(E\asymp(w+1)^3\) be its edge count. For each internal edge, its fundamental loop in this tree can be filled by commuting the appended edge through at most \(2w\) later coordinate steps. The group angle of its tree-gauged link is bounded by the sum of these plaquette angles. Together with \(1-\cos\theta\ge c\theta^2\) this gives, uniformly in the whole configuration,
\[
 \max_e\theta(U_e^{\rm tree})^2
 \le C(w+1)\sum_p(1-\operatorname{Re}U_p).
\]
The linear analogue replaces angles by norms and sums by squares of the curl. For temporal gauge projection let \(g\) be the root rotation. A tree path from \(g\) to \(g_x\) has length at most \(3w\), and along tree edges both spatial links equal identity, so the temporal part contains exactly the gauge differences there. Thus
\[
 \max_x \theta(g_x g^{-1})^2
 \le C(w+1)\sum_{(x,y)\in\mathrm{tree}}(1-\operatorname{Re}(g_x g_y^{-1})).
\]
Again the additive version holds for the Gaussian gauge variables. These two inequalities use no probabilistic independence.

## Comparison on one common rescaled Hilbert space

Use rescaled principal log coordinates \(A,A'\) on the nontree links and \(v\) on the nonroot relative gauges, each in the ball of radius \(\pi\sqrt\beta\), with exact Haar Jacobians. Include the flat density normalization of the preceding fixed-width calculation, so the comparison kernel is the Gaussian before linear change to orthonormal cycle coordinates; arbitrary common constants cancel. The external Haar square roots and internal Haar factors are bounded by their flat values, and within the cutoff their logarithms differ from flat by at most \(CE R^2/\beta\).

Restrict each of these rescaled vectors to norm at most
\[
 R=D\sqrt{(w+1)E\log\beta},
\]
for a sufficiently large fixed \(D\). On this region every Wilson face factor is a product of at most four exponentials of vectors bounded by \(R/\sqrt\beta\), with a common root rotation conjugating the second array. Taylor expansion of the real half-trace has a uniform per-face action error \(C R^3/\sqrt\beta\) from its quadratic term. Since there are \(O(E)\) faces, the integrand of the true kernel divided by the Gaussian kernel integrand lies in \(\exp(\pm\delta)\), with
\[
 \delta\le C_D\left[(w+1)^9(\log\beta)^{3/2}\beta^{-1/2}
                    +(w+1)^7\log\beta\,\beta^{-1}\right].
\]
This is a pointwise comparison on the common retained coordinates, not a series summed over large unconstrained fields.

Here the discarded integrals can be bounded relative to the Gaussian's top eigenvalue, even without estimates about the true vacuum. For the Wilson kernel a violation of any cutoff costs at least \(c R^2/(w+1)\) in the scaled action by the global inequalities, absorbing half-weights. The maximum rescaled-coordinate volume for the internal integration and external Hilbert–Schmidt norm, including fixed Haar constants, is \(\exp[C E\log\beta]\). The norm of the discarded Wilson kernel is therefore at most \(\exp[-(cD^2-C)E\log\beta]\). For the Gaussian, the same cutoff violation costs that much in its quadratic action, and one can keep half the quadratic action for integration. The linear localization inequalities also bound the total squared coordinate norm by \(C(w+1)E\) times that action (spatial curl on each array, tree gradients for the internal relative gauges). Integrating the remaining scalar Gaussian, uniformly in the root rotation, costs at most \(\exp[C E\log(w+2)]\) in the corresponding Hilbert–Schmidt estimate. The Gaussian's full top eigenvalue is at least \(e^{-CE}\): use a normalized product of bounded-radius ball indicators in the external variables and integrate the relative gauges over fixed bounded-radius balls. On this test all local squared energies are bounded by constants, with \(O(E)\) terms. The test is invariant under global color rotations. These estimates allow \(D\) to be chosen independent of \(w,\beta\); within the stated growth regime both tails relative to the Gaussian top are at most \(\exp[-c' E\log\beta]\).

For the retained part the pointwise kernel error is at most \((e^\delta-1)\) times the **full positive Gaussian kernel**. Kernel domination on the common measure bounds its operator norm by this factor times the Gaussian top eigenvalue. Adding the tails and normalizing each operator at its own top gives norm difference \(O(\delta)+O(e^{-c'E\log\beta})\) on the invariant subspace. No exponential dimension factor multiplies the leading comparison error.

## Consequence in lattice units

If \(w\le\beta^{1/40}\), then \(w\delta\to0\). Min-max transfers the normalized first excited Gaussian ratio with error \(o(1/w)\); its log also has this error because the ratio is bounded away from zero. Along a sequence with \(w\to\infty\) in this window,
\[
 w\,\bigl[-\log(\lambda_1(T_{\beta,w})/\lambda_0(T_{\beta,w}))\bigr]
   \longrightarrow 2\pi\sqrt2.
\]
This is a simultaneous limit for the actual Wilson tube, not the assertion that a fixed-width error can be used without width control. The existing logarithmic continuum tuning makes the largest controlled transverse width in lattice units merely \(O((\log(1/a))^{1/40})\), so the physical width still vanishes. The crude Taylor comparison itself cannot reach \(w\asymp1/a\). No bound at that scaling, fixed physical-volume continuum mass, or four-dimensional mass gap is claimed.
