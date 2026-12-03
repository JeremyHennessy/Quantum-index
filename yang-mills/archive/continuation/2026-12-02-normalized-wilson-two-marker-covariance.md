# Where separated trace dependence survives an exact Wilson block step

2026-12-02 UTC. This records a normalized two-marker identity on the actual finite Wilson push, and tests a specific proposed use of a local mixed-log bound. No rate in growing physical distance is assumed.

## Correct normalization at each stage

Use the accepted finite Wilson family, any fixed cutoff N and period p, and the positive joint transition weight of [RG.History.transition_mass](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L153-L161). Write U at finer level m+1, V at level m, and \(K_m(U,V)\) for the actual block density at that step's coupling. Its integral in V with respect to the coarse Haar prior is one for each U. The fine density \(D_{m+1}\) and \(D_m=K_m^*D_{m+1}\) are the actual [Selected/Transfer](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L223-L250) density chain, not a new vacuum. Positivity is recorded in [chosen_positive](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/MULTISOURCE/Determined.lean#L36-L64); [push_integral](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Push.lean#L33-L48) preserves the mass \(Z\) including signed coefficient integrals. Thus \(\mu_m(dV)=D_m(V)dV/Z\), and the reverse posterior on U is
\[
 \Pi_m(V,dU)=\frac{K_m(U,V)D_{m+1}(U)}{D_m(V)}dU.
\]
In particular the joint marginal identity
\(\int\mu_m(dV)\Pi_m(V,dU)=\mu_{m+1}(dU)\) follows before using any locality or positivity of the source.

Fix two real bounded finite-cutoff trace readings F,G (or finite linear combinations). Set \(f_N=F\), \(g_N=G\), \(h_N=FG\), and push each normalized coefficient backwards by \(\Pi_m\). These are conditional expectations of the fine quantities given the coarser state along this finite joint chain. In the squarefree two-marker polynomial at level m the normalized local density is \(1+zf_m+wg_m+zwh_m\); its mixed logarithm coefficient is \(k_m=h_m-f_mg_m\), independently of any marks in an auxiliary polymer representation. Direct subtraction gives
\[
 k_m = \Pi_m k_{m+1}
         +\operatorname{Cov}_{\Pi_m(V,\cdot)}(f_{m+1},g_{m+1}),
 \qquad k_N=0.
\]
One must normalize each pushed coefficient against the **same** actual base density \(D_m\). Pushing an already connected \(k_{m+1}\) alone omits the second summand.

The full finite-volume covariance is therefore, for every admissible stop m₀,
\[
 \operatorname{Cov}_{\mu_N}(F,G)
 =\operatorname{Cov}_{\mu_{m_0}}(f_{m_0},g_{m_0})
  +\sum_{m=m_0}^{N-1}
       \mathbb E_{\mu_m}
       \operatorname{Cov}_{\Pi_m(V,\cdot)}(f_{m+1},g_{m+1}).
\]
For example, integrate the recursion with the marginal identity to see that \(E_{\mu_{m_0}}k_{m_0}\) is exactly the sum. The terms may be signed; the corresponding same-source variance split has nonnegative increment terms, but that does not give separated mixed signs. This identity was independently checked. It applies even if the cutoffs needed to define the compact finite Gibbs-law readings vary across fixed test geometries. For a continuum claim the marker normalization and the adopted mesh-then-period limits still need their actual estimates.

## What an exact local connected logarithm would and would not estimate

The accepted [Funded.logPackage](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/R2I/Campaign/Accepted.lean#L98-L108) carries [LogPackage](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/OPE/Log/Plans.lean#L29-L34) and [LightArity](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/OPE/Log/VelourL.lean#L28-L45). This is real supported cut information and repricing, not a free parameter in the final construction. Separately, [the trajectory Skeleton and Unbilled](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Extra/MULTISOURCE_BOUNDS/Trajectory.lean#L234-L252) include an exact push of unnormalized densities of actual products and require the per-level Raw analytic budgets. Neither the word “mixed” nor that exact push identifies a stopped local mixed log coefficient with the globally normalized connected two-point function. The latter also has the stopped covariance of the two conditional **singletons**. A local piece must be integrated against the actual common density, and a remaining coarse covariance must be propagated or estimated. The analysis does not presume that these packages have exhausted all possible downstream estimates.

Here is an exact example showing why that extra covariance cannot be dropped even if the local result is ideal. Take a correlated standard Gaussian pair \(Z_x,Z_y\) with covariance \(\rho\), and independent standard \(\xi_x,\xi_y\) independent of it. For \(0<a<1\) let \(X=\sqrt a Z_x+\sqrt{1-a}\xi_x\), \(Y=\sqrt a Z_y+\sqrt{1-a}\xi_y\). Condition on the two coarse variables. The cutoff fields \(F=X^2-1\), \(G=Y^2-1\) have **zero** fiber covariance and vanishing mixed derivatives of the conditional cumulant generator to every order where they exist. Yet their conditional singletons are \(a(Z_x^2-1)\) and \(a(Z_y^2-1)\), and their coarse covariance, equal to the full covariance, is \(2a^2\rho^2\) by Wick pairing. This comparison uses L² Gaussian variables and is not an SU(2) Wilson example. It shows absence of a normalization inference, not that the explicit Wilson residual is large.

## Use the identity without dropping the plateau subtraction

For the actual spectral test use \(G=G_r-G_{2r}\) as a **single signed right marker**, with the left marker at its original position. Normalized transport is linear and carries that subtraction exactly, instead of bounding estimates for two undifferenced plateau-sized observables separately. At the cutoff one can form the exact fixed finite spatial/time packet averages; their covariance differs from the raw two-point difference by the product of one-point values. For fixed spatial lattice translations, the latter difference is identically zero by translation symmetry. For the exact compact continuum left and translated-right smears, each right one-point limit is identical in every phase; in a finite numerical surrogate use exact lattice translations or account separately for quadrature/periodic wrapping, rather than declare exact cancellation for an off-grid displacement.

To get a summable dyadic spatial window after the ordered limits, this decomposition needs (i) a spatially improving bound for the integrated posterior covariance increments (or a justified cancellation of their sum), and (ii) a bound for the translated-singleton covariance on an admissible stop, where fields still see the complete coarse configuration. Absolute marker support prices alone do not supply (ii). At the final fixed reference scale, test whether the **normalized reduced trace singleton** has a leading scalar projection or an exact two-connector cancellation, and control non-Gaussian residuals before claiming a Gaussian \(r^{-8}\) comparison. No new actual Wilson rate, third inverse moment, or mass gap is established.
