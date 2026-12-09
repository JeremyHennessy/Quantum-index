# The last noise in the actual Wilson blocking cannot delete a neutral channel

December 9 UTC · Track A B/C/D1. This examines the actual fixed-copy compact SU(2) blocking kernel, not an independent thermal or Gaussian replacement. The exact terminal density identity gives a normalized conditional mean, and the last noise in each step is a strictly injective filter on the signed law of the latent predicted coarse fields. For two disjoint gauge-singlet spin networks the last noise multiplies the **entire connected covariance** by explicit nonzero factors, near one at strong penalty for fixed edge representations. The latent interacting law, including all exterior and shared-tag correlations, remains unpaid.

## 1. Exact normalized read of the original full signed source

Fix an admitted N,p,m+1→m step of the [pinned Wilson history](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L201-L254), with terminal original law at N and vacuum representatives \(\rho_m=\mathrm{Rep}_m.\mathrm{eval}\). Let \(J_m\) be the complete inserted density at level m for one fixed v after applying the original terminal inverse. By [exact encoding and unnormalized source push](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L87-L117), if \(a_m\) is the physical spacing, then
\[
a_m^{-d}J_m=\mathsf P_m(a_{m+1}^{-d}J_{m+1}),\qquad
\rho_m=\mathsf P_m\rho_{m+1},\qquad
a_N^{-d}J_N=\rho_N F_N .
\]
Here \(\mathsf P_m\) is the actual push against probability Haar and the middle equality is the vacuum transfer in Selected. The mesh factors cancel exactly since \(a_m=\mathrm{block}(m)\,a_{m+1}\); there is no fresh factor depending on a guessed running scalar and no change to \(F_N\). Every step's partition is the original partition by the normalized kernel. Hence
\[
 H_m(V)=a_m^{-d}J_m(V)/\rho_m(V) = \mathbb E[F_N(U_N)\mid U_m=V].
\]
This holds wherever the density is positive, in particular almost everywhere, for the actual multistep positive joint law. A vacuum scalar may be subtracted from \(F_N\) throughout. This identity retains all regular, signed and forced terms; taking those terms separately or forgetting the coarse marginal would be a different estimate. It proves no identity between a product of two such means and the full two-mark read.

## 2. Separate only the actual explicitly independent final noise

The [pinned step definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L29-L79) first selects all site and bond tags with their stated **joint likelihood** (given the fine field), then predicts a field \(Q=Q(U,t)\). Finally it draws \(V_e=\xi_e Q_e\) with independent central \(\xi_e\) on every coarse link, density proportional to \(\exp(x\,r(\xi_e))\), \(x=\beta_{m+1}\kappa>0\) using the [pinned fundamental price](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/MatrixGroup.lean#L110-L115) with \(r=\operatorname{ReTr}/2\), \(\kappa\) the selected positive kernel penalty. The \(Q\) fields need not be independent or approximately flat. Tag weights, rare branches, actual nonflat fine fields and the complete vacuum law are all retained before applying the noise. Condition on Q for this last stage only; do not replace its law with Haar.

For a finite signed (or complex) measure \(\nu\) on Q, let \(C_x\nu\) be its convolution by the product final noise. If the signed measure is obtained by weighting the full input by \(F_N\), then it is exactly the pre-noise signed \(Q\) law. Its noisy law is \(H_m\,\mu_m\), and the unmarked output is \(\mu_m\) separately. This holds on arbitrary compatible finite tori; no exchange of volume and cutoff limits is used. For a spin network \(\Phi\) having representation \(j_e\) on each occupied oriented link, the central noise acts as
\[
 C_x^*\Phi(Q)=\lambda_{\boldsymbol j}\Phi(Q),\quad
 \lambda_{\boldsymbol j}=\prod_e k_{j_e}(x),\qquad
 k_j(x)=\frac{I_{j+1}(x)}{I_1(x)}.
\]
The formula holds for any invariant intertwiners; apply Schur's lemma to each link matrix before the invariant contraction. On inverse-oriented traverses use the dual, which has the same central multiplier. The label here is the Fourier label of the **whole function on that link**; products or repeated links must first be decomposed, not assigned the product of unreduced multipliers.

For completeness the character formula at angle θ is \(\chi_j=\sin((j+1)\theta)/\sin\theta\), with class Haar density \((2/\pi)\sin^2\theta\). The central Fourier eigenvalue is expectation of \(\chi_j/(j+1)\) in the tilted Haar law. The cosine identity \(\sin((j+1)\theta)\sin\theta=[\cos(j\theta)-\cos((j+2)\theta)]/2\) and the Bessel recurrence give the stated ratio with the scalar partition canceling. The [strictly positive series for \(I_{j+1}\)](https://dlmf.nist.gov/10.25.E2) proves every eigenvalue is nonzero. Peter–Weyl matrix coefficients on the product group span a uniformly dense algebra of continuous functions on the compact finite link space. Therefore for each such regulator \(C_x\nu=0\) if and only if \(\nu=0\), also for gauge-invariant signed measures. This is not injectivity of the complete fine→coarse step: the prior map through prediction and tag mixing can lose information or cause real signed cancellations. The inverse filter is not uniformly bounded: at fixed x its high labels have factorially small coefficients.

## 3. Exact connected two-marker consequence and uniform bounded-Casimir estimate

For two spin networks \(\Phi,\Psi\) on disjoint coarse edge sets (common vertices are allowed), their conditional products under the last noise factor at fixed Q. Thus for the *actual* noisy and predicted laws, with covariance interpreted bilinearly or with one conjugation,
\[
 \operatorname{Cov}_{V}(\Phi(V),\Psi(V))=
 \lambda_{\boldsymbol j}\lambda_{\boldsymbol \ell}
 \operatorname{Cov}_{Q}(\Phi(Q),\Psi(Q)).
\]
Both centered means scale as well. No connected term, tag covariance or shared exterior mean was dropped. The formula is not valid across shared edge supports without their representation product decomposition. For the original normalized stress source and any such single eigennetwork,
\[
 \mathbb E[F_N\Phi(V)] =\lambda_{\boldsymbol j}\,\mathbb E[F_N\Phi(Q)] ,
 \quad
 |\mathbb E[F_N\Phi(Q)]|
 \le \lambda_{\boldsymbol j}^{-1}\,\|H_m\|_{L^2(\mu_m)}\ \|\Phi\|_{L^2(\mu_m)} .
\]
The same estimates apply to centered moments after subtracting their true corresponding means. They do not change how the native source's b_(N,p) is normalized.

An explicit bound does not require a Bessel asymptotic. For any integer weight k, \(1-\cos(k\theta)\le k^2(1-\cos\theta)\). Averaging over weights \(-j,-j+2,\dots,j\) gives \(1-\chi_j/(j+1)\le j(j+2)(1-r)/3\). In the tilted Haar law, \(t=1-r\) has density proportional to \(t^{1/2}(2-t)^{1/2}\exp(-xt)\) on [0,2]. It is a Gamma(3/2,x) variable reweighted by the decreasing taper \(\sqrt{2-t}\,1_{t\le2}\). Negative one-variable covariance between t and this taper gives \(\mathbb E[t]\le 3/(2x)\). Therefore
\[
 0\le 1-k_j(x)\le \frac{j(j+2)}{2x},\qquad
 1-\lambda_{\boldsymbol j}\le \frac{\sum_e j_e(j_e+2)}{2x}.
\]
If each occupied label satisfies \(j_e(j_e+2)\le x\) then \(\lambda_{\boldsymbol j}\ge \exp(-\sum_e j_e(j_e+2)/x)\) from \(\log(1-z)\ge-2z\) on [0,1/2]. The bounds have no volume factor apart from the actual occupied-Casimir count. They apply, for example, to two distinct edge-disjoint neutral plaquette networks in the true coupled coarse law. A whole large network can be attenuated; the claim does not override the independent perimeter or rare relative-error obstructions. This is a quantified **lower survival** at one specific stage, not a useful upper bound on the latent connected response by itself.

## 4. Decision and verification

The last additive randomization cannot be the mechanism that annihilates broad low-Casimir neutral correlations. To earn actual interacting decay, target the precursor law of Q: cancellations in exact tag/connector averaging, interaction across inactive exterior fields, or a controlled recursion for the normalized source and connected spin networks. A multiscale product of the displayed multipliers would require preservation of a known representation sector by the noncommuting predictor maps; none is assumed. At fixed physical scale and arbitrary refinement the needed bounds on the latent law and complete scalar response are not established. Group link Fourier labels are not physical transfer or Bohr energies. Maxwell, logarithmically gapless, hidden-neutral, coherent-curvature, and gapped extensive comparators are not excluded. The inverse-5/2 moment and common mass gap remain open.

[Reproducible independent quadrature fixture](verify-wilson-block-penalty-noise-injective.mjs) compares normalized character quadratures against a separate positive-series calculation and checks the one-link/product inequalities. Executed 384 character comparisons and 9,216 product checks; maximum absolute disagreement 1.12e−14. This supplements the exact analytic proof and source audit, not a separate mathematical referee or an upstream Lean replay. No change to production or frozen manuscript.
