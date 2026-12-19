# Collective magnetic rest forms have a volume-uniform conditional innovation

December 19 UTC · Track A, C/D1 · actual isotropic compact SU(2) Wilson path law at its original step. A spatially coherent substitution can be controlled in the **independent conditional innovation**, with the correct square-root volume scaling and no independence assumption on exterior staples. The retained means and the complete signed native stress source are not controlled.

## Setup and factorization in the original path law

Take a 3-dimensional periodic spatial box with all sides at least three, V sites, and at least three temporal slices. At each spatial slice j write \(D_p=1-\operatorname{Re}\operatorname{tr}(U_p)/2,\ Q_p=D_p^2/2,\ A_p=D_p-Q_p\), where \(A_p=(3-\chi_1(U_p))/8\). For \(F\) equal to D, Q or A, let \(M_j(F)=V^{-1/2}\sum_{p\ {\rm spatial\ at}\ j} F_p\); each unoriented elementary positive plaquette is counted once. Put \(Y_F=M_1(F)-M_0(F)\).

At time zero choose outgoing x-links at a maximal independent set S of spatial vertices for the graph with adjacency in the y and z directions only. Its maximum degree is four, so \(|S|\ge V/5\). A spatial plaquette contains at most one selected link; a temporal plaquette has at most one time-zero x-link. Condition on all remaining path links, denoted H. The Wilson action therefore factors in the selected links. Each selected unit quaternion q has a conditional density proportional to \(\exp(\beta q\cdot t)\) where t is the sum of the six unit four-vector staples. This is the ordinary one-link Wilson heat bath (see [Lüscher's lectures, §2.3.4](https://luscher.web.cern.ch/luscher/lectures/LesHouches09.pdf#page=32)); what matters here is conditional independence of the whole selected layer, not a replacement of physical transfer by heat-bath dynamics. Opposite orientations do not change the statement: cyclic trace, real part, and \(q^{-1}=\bar q\) make the plaquette trace linear in q with a unit coefficient.

The four spatial plaquettes meeting selected link \(\ell\) contribute a constant minus \(q_\ell\cdot s_\ell\) to their D sum, where \(s_\ell\) is the sum of those four spatial unit vectors and is H-measurable. Because no term contains two selected links, conditional covariance of different selected contributions vanishes exactly. All time-one spatial terms are H-measurable. In particular, the conditional variance of \(Y_D\) is exactly
\[
V^{-1}\sum_{\ell\in S}\operatorname{Var}(q_\ell\cdot s_\ell\mid H).
\]

## No cancellation in the spatial staple sum on a cold local patch

If all four spatial deficits at \(\ell\) are at most \(\varepsilon\), then the *actual sampled* \(q_\ell\) has \(q_\ell\cdot s_\ell\ge4(1-\varepsilon)\). Thus \(|s_\ell|\ge4(1-\varepsilon)\), an implication for an H-measurable event, not a claim that q is fixed in the conditional law. A union bound in the original law gives probability at least \(1-4p_\varepsilon\) for that event, where \(p_\varepsilon=\sup_p \mathbb P(D_p>\varepsilon)\). The established site-reflection estimate in the [local adjoint debit](2026-12-19-wilson-local-adjoint-dirichlet-debit.md) gives \(p_\varepsilon\le\min(1,C\beta^{1536}e^{-\beta\varepsilon})\) on its admissible reflected periodic boxes; the graph count itself holds on every stated box. Retain the hypotheses of the site-reflection estimate for the final coupling bound, and do not enlarge them using the graph calculation.

The prior axial/transverse quaternion variance estimate is a lower bound on the *minimum* covariance eigenvalue, \(c/(1+6\beta)^2\) here since \(|t|\le6\). It applies even if the spatial staple sum is not aligned with the full temporal-plus-spatial sum. Taking expectations and using the density of selected links gives
\[
I_D:=\mathbb E\operatorname{Var}(Y_D\mid H)
  \ge c(1-\varepsilon)^2(1-4p_\varepsilon)/(1+\beta)^2
\]
when \(p_\varepsilon\le 1/4\). All coefficients are for the coherent \(V^{-1/2}\) rest sum, not for a single plaquette. No sign condition on cross covariances outside this conditional layer is assumed.

## Relative control of the adjoint replacement in this same innovation

For Q the normalized conditional variance is likewise a sum over S. Use two conditional copies of the selected link at each summand. With all eight old/new involved deficits at most \(\varepsilon\), the difference of the four terms \(D^2/2\) is at most \(2\varepsilon^2\) in absolute value. Off that event the difference is at most eight. Both copies have the original single-configuration marginal, so a union bound costs at most \(8p_\varepsilon\) in the annealed variance. It follows that
\[
I_Q\le C(\varepsilon^4+p_\varepsilon).
\]
There is no factor V, and no assertion that all ancestral noise is small. With \(\varepsilon=1544(\log\beta)/\beta\) for large beta, \(p_\varepsilon=O(\beta^{-8})\) and
\[
I_D\ge c(1+\beta)^{-2},\qquad I_Q/I_D\le C(\log\beta)^4/\beta^2.
\]
The \(L^2\) norm of the conditional-centering projection now gives \(|\sqrt{I_A}-\sqrt{I_D}|\le\sqrt{I_Q}\). This is a genuinely collective, normalized comparison in the innovation only; taking a naive sum of separate one-plaquette form bounds would not give it.

## Physical implication and precise failure of the next inference

For these gauge-invariant slice sums, the original-period stationary path form is \(\frac12\mathbb E Y_F^2\). At fixed spatial box and coupling take the temporal vacuum limit first. The unconditional quantity for D and A has volume-uniform lower bound \(c(1+\beta)^{-2}\), since the expectation of the conditional variance is nonnegative and bounded below as above. One may pass the finite-period inequalities for unconditional forms to this limit; a separate infinite-path conditional-measure construction is not needed.

For upper control of the actual error, the exact missing term remains \(\mathbb E(\mathbb E[Y_Q\mid H])^2\); similarly the signed source's mixed exterior terms must be kept. A field carried entirely by H can give zero innovation and large original form, so the conditional statement cannot prove a full relative estimate. Moreover the one-step form downweights physical frequency \(\omega\) by \(1-e^{-h\omega}\); a lower bound on it gives no lower *spectral edge*, and upper control in that form alone gives no inverse fifth. The spatial-mark proof omits electric insertions native to the exact signed stress, and yields neither fixed-physical-distance decay nor a continuum limit. The bounded nonlinear Maxwell observable still has a critical soft neutral sector despite the small UV correction. Hidden low-frequency weight, logarithmic gapless controls, coherent exterior curvature, rare relative amplification in the complete source and extensive gapped comparisons are not excluded. Do not pursue another innovation-only refinement as an infrared strategy: test a Wilson-specific bound on the retained term with the original signed mark or pivot to a different interacting dynamical mechanism.

The [exact fixture](verify-wilson-collective-magnetic-innovation-2026-12-19.mjs) enumerates admissible spatial and temporal plaquette incidences, including odd sides, exact coefficient-vector inequalities, and paired cutoff algebra. It checks 216 boxes, 323433 spatial and 323433 temporal plaquette instances, 13824 quaternion-vector fixtures and 729 paired cutoff fixtures. The original-law factorization, stochastic lower bound and limiting step are analytic, not outputs of a Wilson simulation.
