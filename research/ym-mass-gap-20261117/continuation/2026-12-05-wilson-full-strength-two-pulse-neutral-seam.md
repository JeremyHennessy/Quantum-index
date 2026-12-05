# Neutral coupling from two full-strength magnetic seam pulses

December 5, 2026 UTC. Base 10059d38d3c13686b906b313d8c708ee0117bf3a. Track A / C,D1. The earlier [averaged Hessian](2026-12-03-wilson-thermal-neutral-interface-covariance-hessian.md) probes derivatives at zero interface activation. This note restores one crossing spatial face at exactly two selected times to the full coupling, keeping all other interface magnetic terms absent. It proves a nonzero averaged neutral coupling with the **actual** full internal side actions. This is not the fully restored interface.

## Exact conditional density up to a relative period error

Retain the [original zero-interface crossing kinetics and conditional twisted rings](2026-12-03-wilson-interface-charged-period-tail-and-spectator-cancellation.md), and all spatial and temporal terms inside each side. Choose a single nonwrapping interface face with different crossing edges \(x,y\); switch on positive pulse strengths \(g_0,g_1\) at times \(0,d\) where \(1\le d\le N/2\). At full pulse strength their values are both \(\beta\). Use \(e^{g_j W_j}\), \(W_j=\operatorname{ReTr}U_{p,j}/2\); the difference from the standard action exponential is a configuration-independent factor. Temporal parallel transport via the actual side links brings both side spatial links at time \(d\) to their earlier frames. Let \(\ell,\rho\) be the two resulting side temporal rectangle holonomies, not just their real parts.

For \(a_n(g)=2 I_{n+1}(g)/g\), \(\kappa_n(g)=a_n(g)/a_0(g)\), and \(d_n=n+1\) the standard Wilson expansion is \(e^{g\operatorname{Re}u}=\sum_n d_n a_n(g)\chi_n(u)\). Use the same formula by continuity at \(g=0\). The character expansion and invariant contractions are standard; see [Oeckl–Pfeiffer](https://arxiv.org/abs/hep-th/0008095) for the general finite periodic compact-group dualization. We do not claim originality for ordinary character expansion.

In the auxiliary integral, replace only the two long complementary kernels of length \(N-d\) on \(x,y\) by their constant mode. For each \(n\), integration over the two genuine short crossing increments multiplies the later character by \(\kappa_n(\beta)^{2d}\), because its dependence on each crossing variable is a left/right matrix coefficient of type \(n\). Independent Haar integration over the two initial crossings gives
\[
\int\chi_m(L_0Y R_0^{-1}X^{-1})\chi_n(L_dY R_d^{-1}X^{-1})\,dX\,dY
 =\frac{\delta_{mn}}{d_n^2}\chi_n(\ell)\chi_n(\rho)
\]
by character orthogonality in \(X\) followed by averaging a conjugation in \(Y\). The two representation dimensions from the Boltzmann factors cancel. After dividing out the two pulse constants \(a_0(g_0)a_0(g_1)\), the exact auxiliary conditional density factor is
\[
B(\ell,\rho)=\sum_{n\ge0}w_n\chi_n(\ell)\chi_n(\rho),\qquad
w_n=\kappa_n(g_0)\kappa_n(g_1)\kappa_n(\beta)^{2d},\quad w_0=1.
\]
All \(w_n\) are nonnegative and the signed character sum is positive as the original positive auxiliary integral. In particular one cannot call it a pointwise mixture of positive side densities.

Set \(\xi=(1+3/(2\beta))^{-1}\) and \(\epsilon_k=(1+\xi^k)/(1-\xi^k)^3-1\). Pointwise ratios of the two original unnormalized conditional endpoint factors to the opened ones are between \((1-\epsilon_{N-d})^2\) and \((1+\epsilon_{N-d})^2\): multiply the positive full-strength pulse insertion *before* integrating the kernel inequalities. Thus the comparison is relative and does not cost \(e^{g_0+g_1}\). Other crossing rings contribute a product of factors in \([1-\epsilon_N,1+\epsilon_N]\), untouched by the pulse. With \(m\) total crossing edges and \(\eta=\epsilon_{N-d}+m\epsilon_N\) sufficiently small, normalization of the joint side probability gives a density ratio \(1+O(\eta)\) to the product of the two full independent internal Wilson histories tilted by \(B\). This controls its effect on covariance of bounded side probes by \(O(\eta)\). Smallness of the long-ring correction is not the suppression of the short crossing return.

## Nonperturbative averaged neutral witness

Take mirrored blocks with identical interior geometries and coupling, and use the corresponding mirrored rectangles. Conjugation or inversion under the mirror leaves SU(2) characters unchanged. Under either product factor let \(\mu_n=\mathbb E\chi_n\) and \(\nu_n=\mathbb E[F\chi_n]\) where \(F\) is the same real bounded function of that side rectangle; set \(Z_B=\sum_n w_n\mu_n^2\). The auxiliary tilted covariance is exactly the Gram determinant
\[
\operatorname{Cov}_{B}(F_L,F_R)
=\frac{\sum_{i<j}w_i w_j(\mu_i\nu_j-\mu_j\nu_i)^2}{Z_B^2}.
\]
Use identical side laws, not positivity of each \(\chi_n\). The \(0,1\) summand with \(F=\chi_1\) gives \(w_1\operatorname{Var}(\chi_1)^2/Z_B^2\). For \(d=1,\ g_0=g_1=\beta\ge1\), \(w_1=\kappa_1(\beta)^4\) is bounded below by a positive constant. The one-step temporal rectangle is a genuine plaquette on its own side. The [conditional staple variance argument](2026-12-03-wilson-thermal-neutral-interface-covariance-hessian.md#actual-averaged-nonzero-witness) gives \(\operatorname{Var}(\chi_1)\ge c/(1+\beta)^2\) uniformly in the side volume, with the factor of two between \(\chi_1\) and the normalized trace immaterial. The Bessel upper cost \(\kappa_n(\beta)\le \xi^n\) and \(|\mu_n|\le n+1\) give \(Z_B\le\sum_n(n+1)^2\xi^{4n}\le C(1+\beta)^3\). Hence the exact two-pulse Wilson law satisfies
\[
\operatorname{Cov}_{\rm two\ pulses}(\chi_1(\ell),\chi_1(\rho))
\ \ge\ c(1+\beta)^{-10}-C(\epsilon_{N-1}+m\epsilon_N).
\]
In particular the bound is positive at sufficiently fine fixed-physical-period pages with \(\beta=O(\log(1/a))\), \(N\) of order \(a^{-1}\), and polynomial \(m\). It is a finite-activation neutral covariance bound at a microscopic source, with no analytic expansion in small strengths. It does **not** say the covariance has a nonzero continuum limit, or that a normalized stress trace does so. The specific two short pulses regenerate a neutral coupling even when the long period's charged correction is tiny; no independent-field, positive full-seam coefficient, or inverse moment inference is warranted.

Separate internal referee checked the Haar normalization, true-period relative comparison and covariance bound for the mirror laws. [Fixture](verify-wilson-full-strength-two-pulse-neutral-seam.mjs): 24,576 exact moment, character integration and Gram determinant checks. The finite design integrates the tested degrees only and is not a simulation of the interacting law.
