# Positive-half Wilson heat with a quantitative support error, and an exact no-gain test

December 11, 2026 UTC · Track A C/D1 · base 7502580748832dcab17a317ff1afd1349064f9c1.

**Result.** Replacing the full reversible heat by genuinely positive-half conditional heat preserves physical reflection positivity, with an explicit diffusive boundary error in the actual compact Wilson law. However, for a pair separated by the actual split this repair leaves the exterior-means covariance **exactly unchanged**, even if every nonconstant conditional mode is removed. Thus support preservation alone cannot pay the missing neutral estimate. This is not a physical mass gap or a bound on the unaltered outside response.

## 1. Actual original regulator and a partial heat

On the same full finite nonaliasing periodic Wilson regulator and probability \(\mu\) as the [signed diffusive cutoff](2026-12-11-native-wilson-signed-diffusive-exterior-cutoff.md), use the product round SU(2) metric. For any set \(I\) of variable links and complement \(O\), let \(L_I=d_I^*d_I\) with adjoint taken in the actual original law; \(L=L_I+L_O\) on smooth scalar observables and in forms. As a direct integral over \(O\), \(e^{-tL_I}\) is the genuine conditional Langevin semigroup on the \(I\) fibres. It freezes \(O\), rather than deleting or replacing its Gibbs distribution. It is a contraction and fixes all functions of \(O\). The vector heat \(\mathcal L_{I,1}\) is the nonnegative Witten Hodge form on each conditional fibre. The inner product throughout is the actual \(\mu\) integral, including all conditional exterior means.

Let the original signed mark \(F\in H^1(\mu)\) depend only on a set \(A\subset I\), including its complete finite source support and whatever physical multiplier it has. Let \(I_\partial\) consist of the inside links sharing a plaquette with at least one outside link. Let \(d_0\) denote the actual graph distance from \(A\) to that inside interface in the induced plaquette-neighbor graph on \(I\). Take \(d_0=\infty\) if they are in different components. If \(I\) and the neighboring outside links that enter its plaquettes are in the allowed positive-time algebra, then \(e^{-tL_I}F\) is one-sided for every \(t\). This follows directly from the conditional coefficients of the partial generator: no outside link that shares no plaquette with \(I\) is used. Use two guards as needed on the actual time circle. No unrestricted statement is made for a wrapping mark.

## 2. Pay the boundary error in the full interacting law

In the product connection, differentiate the scalar conditional heat equation in the frozen coordinates. The commutator is solely the mixed Wilson Hessian, since the configuration Laplacian in \(I\) has no \(O\) coefficient. For smooth \(F\), \(d_OF=0\), and variation of constants gives
\[
 d_O e^{-sL_I}F
 =\int_0^s e^{-(s-u)L_I^{(O)}}\,C_{OI}\,e^{-u\mathcal L_{I,1}}d_I F\,du,\qquad
 C_{OI}=\beta\,\mathrm{Hess}_{OI} V .
\]
Here \(L_I^{(O)}\) is conditional scalar heat on the exterior covector coefficients, a contraction in the original norm since the exterior fibres are fixed by the heat. The sign follows from differentiating \(L_I=-\Delta_I-\beta\nabla_I V\cdot\nabla_I\), with the semigroup equation using \(-L_I\). This differentiates the equation at each frozen parameter, not its conditional norm or a different law. Compact coefficients permit smooth differentiation, with the resulting bounds extended by \(H^1\) density. The mixed blocks have norm at most \(\kappa=18\beta\) in the stated Wilson normalization, and use only \(I_\partial\). This uses the same two-link trace bound and block row/column norm counts as the previous full-space estimate.

Within every fibre the link-weight conjugation of the preceding report applies unchanged: the conditional Hodge operator is nonnegative, link-diagonal differential and Ricci parts commute with component weights, and only the mixed inside Hessian crosses link components. Hence for \(\theta>0\)
\[
 \|d_O e^{-sL_I}F\|_2\le
 \kappa s\,e^{-\theta d_0+\kappa s(\cosh\theta-1)}\|d_I F\|_2 .
\]
Schur bounds are uniform in the frozen values before integration, inclusive of rare configurations. The factor \(s\) is the time integration; no perturbed law or independence of link forces is substituted.

For any test \(G\), the weak Duhamel formula is the integral of \(\langle d_Oe^{-(t-s)L}G,d_Oe^{-sL_I}F\rangle\) from zero to \(t\), for the difference \(e^{-tL_I}-e^{-tL}\). On smooth functions differentiate the mixed semigroup pairing, and extend by finite energy; the exact dissipative identity gives
\(\int_0^t\|d_O e^{-(t-s)L}G\|_2^2\,ds\le \frac12\|G\|_2^2\).
Cauchy–Schwarz therefore proves the **actual norm** comparison
\[
 \boxed{\ \|(e^{-tL}-e^{-tL_I})F\|_2
 \le \frac{\kappa t^{3/2}}{\sqrt6}
 e^{-\theta d_0+\kappa t(\cosh\theta-1)}
 \|d_I F\|_2 .\ }
\]
This is an auxiliary-time bound only. For \(d_0\asymp a^{-1}\), set \(\ell=\log(1/a)\), \(t=d_0^2/(4\kappa M\ell)\), \(\theta=2M\ell/d_0\le1\). The exponential is at most \(e^{-M\ell}\), so the explicit error can be made polynomially small at fixed physical distance **if** the complete normalized gradient has a proved polynomial envelope. No approximation at arbitrary times, no separation at a vanishing guard, and no \(a\)-dependent norm waiver are implicit.

For time reflection \(\Theta\), \([L,\Theta]=0\) on the original symmetric regulator. Thus \(\langle F,e^{-2tL}\Theta F\rangle\) equals the reflected pairing of the two full-heat copies. Replacing each by its conditional positive-half copy changes it by at most \(2\|F\|_2\) times the single-copy error above, using contraction of both heats. The replacement has nonnegative reflected pairing by the original Osterwalder–Schrader positivity on the one-sided observable algebra. This repairs the structural defect of the [global hard cutoff](2026-12-11-diffusive-auxiliary-cutoff-breaks-reflection-positivity.md); it does not endow the global low spectral projector with that property.

For method comparison, [Shen–Zhu–Zhu Lemma 4.10](https://arxiv.org/pdf/2204.12737#page=27) supplies short-range commutator context for Wilson stochastic dynamics; the result here estimates the difference against a frozen-half conditional generator by the actual conditional Hodge propagator and full-law energy identity, with no global mixing assumption. [Osterwalder–Seiler](https://doi.org/10.1016/0003-4916(78)90039-8) and [Brydges–Fröhlich–Seiler I, Theorem 2.8](https://repo-archives.ihes.fr/FONDS_IHES/I_Prepublications/FROHLICH/1978-1980/P_78_237/P_78_237_web.pdf#page=37) give the positive-half algebra framework, not any positivity claim for a stochastic spectral projector. This is a conditional-support application of standard semigroup tools, not a worldwide priority claim.

## 3. The exact obstruction: allowed half filtering leaves the exterior signal unchanged

Let \(I,J\) be disjoint interiors with no plaquette joining their links; for a reflection pair use \(J=\Theta I\) and an actual fixed-link separator around both original cuts. Let \(H\) be the whole retained exterior and let \(G\) be supported in \(J\). At fixed \(H\), the \(I,J\) fibres are independent under the actual compact Wilson density, not merely approximately so. Let \(f_I,f_J\) be any bounded Borel functions of their conditional self-adjoint generators with \(f_I(0)=f_J(0)=1\); examples include heat and hard low conditional cutoffs retaining constants. At each \(H\), the conditional constant function is a zero eigenvector, so
\[
 E[f_I(L_I)F\mid H]=E[F\mid H],\qquad
 E[f_J(L_J)G\mid H]=E[G\mid H].
\]
The filtered observables are still conditionally separate. Therefore their entire annealed covariance is
\[
 \operatorname{Cov}(f_I(L_I)F,f_J(L_J)G)
   =\operatorname{Cov}(E[F\mid H],E[G\mid H])
   =\operatorname{Cov}(F,G).
\]
Choosing \(f(0)=0\) can erase the term only by explicitly changing the source's conditional mean; it gives no original-law bound. This exact identity includes communication through the shared exterior, even in a clean massive Gaussian control. A local half stochastic spectrum is not a physical energy spectrum, and an arbitrarily strong half update preserving the conditional constant does not suppress the surviving neutral channel. Maxwell, logarithmically soft tails and hidden states remain valid controls; rare relative amplification is not incurred by this bound but the actual source norm still has to be paid.

**Decision.** After the reflected global-cutoff failure and the exact no-effect result for pure half smoothing, pivot to a mechanism that changes or bounds the **joint retained exterior law with the original marks kept**, or to a direct source-specific physical transfer estimate. Do not attempt a second variant of half-local averaging as a general contraction proof. The physical inverse-5/2 goal, dense-family threshold and continuum gap remain open. Frozen manuscript, readiness and release restrictions are untouched.

[Verification fixture](verify-native-wilson-half-clock-support.mjs): 5,600 exact parameter-derivative coefficient comparisons in a finite signed-coupling Gaussian control, 448 exact first-boundary-path checks, and 3,600 exact conditional-mean/stationarity cases. These corroborate the algebra and do not replace the interacting proof or constitute a separate referee.
