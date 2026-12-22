# A joint Wilson electric tail gives exponentially weighted local-state cooling

December 22 UTC · A1/A3/C/D1 · exact native compact SU(2) Wilson transfer at finite nonzero anisotropic near-electric magnetic coupling, on the original clock. This answers how [fixed-footprint trace-norm cooling](2026-12-22-wilson-native-local-quantum-cooling.md) degrades on growing supports and admits local unbounded operators. It replaces separate single-link moment tails by one genuine joint estimate.

**Result.** Let \(F\) be \(p\) spatial links at a marked slice of the common buffered arc. Let \(\mathcal N_F=\sum_{e\in F}n_e\), with \(n_e\) the Peter–Weyl highest-weight operator on link \(e\). For some \(c>0\) and \(C<\infty\) at fixed native parameters, the original Gauss Gibbs state and its vacuum satisfy
\[
 \operatorname{Tr}\rho_F e^{c\mathcal N_F}\le C e^{Cp}.
\]
For \(0\le\gamma<c\), the two original periods, or an original period and the vacuum, satisfy
\[
 \left\| e^{\gamma\mathcal N_F/2}
          (\rho_{B_1,F}-\rho_{B_2,F})e^{\gamma\mathcal N_F/2}\right\|_1
       \le C_\gamma e^{C_\gamma p-c_\gamma d},
\]
where \(d\) is the coarse buffer to unmatched boundaries for the enlarged local support. No independence, spatial-volume bound, or small full Gibbs trace is assumed. In particular this controls growing sets with \(p=o(d)\), and permits local polynomial electric weights in the state comparison. It does not yield a uniform comparison on fixed physical three-dimensional blocks in the target continuum scaling.

## 1. Joint analyticity from one actual Wilson seam

Keep the marked slice strictly inside a shared coarse block and use the exact native [local translation likelihood](2026-12-22-wilson-native-local-quantum-cooling.md#1-exact-seam-translation-becomes-a-bounded-local-likelihood) with \(f=1\). At each \(e\in F\) take any conjugate \(\xi_e\) of the Cartan direction whose unitary generator has weights \(n_e,n_e-2,\ldots,-n_e\) in the corresponding representation. The generators on distinct links commute strongly in the ambient tensor product. For \(L=\sum_{e\in F}L_{e,\xi_e}\), the exact trace \(\operatorname{Tr}\rho_F e^{itL}\) at real \(t\) is the expectation of the same local likelihood for shifts \(h_e=\exp(t\xi_e)\). Every affected link kernel is a normalized exponential of the fundamental trace and every affected spatial half-factor is an exponential of finitely many traces of products of links and inverses. In the exact likelihood, replace these traces by their holomorphic matrix traces on the complexified group, not by real parts off the real subgroup.

For a fixed complex disk \(|z|\le r_0>0\), the shifted matrix norms and inverse norms are uniformly bounded in the axes. The ratios are bounded by \(A^p\): only \(p\) kinetic factors and at most a fixed bounded-incidence multiple of \(p\) spatial plaquettes appear, and their original denominators are bounded away from zero on the compact real subgroup. This gives an analytic extension of the characteristic function with that bound without assuming the state already admits an unbounded exponential. More formally, use the holomorphic dominated integral on each finite volume; the bound is independent of that volume and of the given axes.

As in the preceding local cooling result, the centered difference for \(\operatorname{Tr}\rho_F |1-e^{itL}|^{2k}\), divided by \(t^{2k}\), tends to the signed \(2k\)-th derivative of the analytic characteristic function at zero (the difference polynomial annihilates all smaller powers). Fatou in the positive scalar spectral measure of \(L\) and Cauchy then give
\[
 \operatorname{Tr}\rho_F L^{2k}\le (2k)!\, A^p r^{-2k}
\]
for a fixed \(0<r<r_0\). For \(0<u<r\), the nonnegative power series for \(\cosh(uL)\) and \(e^{uL}\le2\cosh(uL)\) imply
\[
 \operatorname{Tr}\rho_F e^{uL}\le 2A^p/(1-(u/r)^2).
\]
This works for the joint sum in **every** choice of local axes under the actual original state. It is not Markov's inequality applied to an independence assumption.

## 2. Convert joint Cartan moments into joint representation occupation

Average the last inequality over independently Haar-rotated axes on the marked links. For rigor, insert first the finite projector \(\mathbf1_{\{\mathcal N_F\le R\}}\), which commutes with all the rotations and with these generators; compression only lowers the positive exponential. On the \(n\)-th SU(2) block, Schur averaging is scalar with multiplier
\[
 b_n(u)=\frac{\sum_{\ell=0}^{n}e^{u(n-2\ell)}}{n+1}
 \ge \frac{e^{u n}}{n+1}\ge c_u e^{u n/2},
 \qquad c_u=\inf_{n\ge0}\frac{e^{u n/2}}{n+1}>0.
\]
For the product of independently chosen axes the twirled operator is the product of these scalars, while the state's distribution of link labels is not changed or factorized. Monotone convergence as \(R\to\infty\) gives the first claim with \(c=u/2\), after absorbing \((A/c_u)^p\). The vacuum claim follows first on bounded joint cutoffs by finite-regulator cooling or trace convergence, and then by positivity. Electric labels are still not physical Hamiltonian energies.

## 3. One total-grade cutoff and a weighted trace-norm error

For \(P_R=\mathbf1_{\{\mathcal N_F\le R\}}\), the finite rank \(D_{p,R}\) has a constant coordinate diagonal. In group harmonics a tuple of link weights contributes \(\prod_e(n_e+1)^2\), whence
\[
 D_{p,R}\le e^{\theta R}
 \left(\sum_{n\ge0}(n+1)^2 e^{-\theta n}\right)^p
 \quad(\theta>0).
\]
This is a cutoff for the proof, not a restriction on the actual physical Gibbs dynamics. No product cutoff and no \((R+1)^{3p}\) cost is incurred.

Write \(W=e^{\gamma\mathcal N_F/2}\) and \(\sigma_B=W\rho_{B,F}W\) as a positive trace-class form, well-defined by the joint bound. Its trace is at most \(Ce^{Cp}\) and
\(\operatorname{Tr}((1-P_R)\sigma_B)\le Ce^{Cp-(c-\gamma)R}\).
For each of the two states (including vacuum), the [gentle projection bound](https://arxiv.org/pdf/quant-ph/9807019#page=4), after trace normalization, costs \(Ce^{Cp-(c-\gamma)R/2}\) in trace norm. For any bounded \(Q\) of norm at most one the truncated weighted testing kernel for \(P_R W Q W P_R\) has uniform absolute norm at most \(e^{\gamma R}D_{p,R}\), by the two finite-dimensional evaluation vectors and the operator norm on \(P_R\). Reconstruct it as the normalized Haar integral of multiplication times local translations, as in the preceding proof. Their exact native likelihood costs at most \(C^p\) times this kernel bound; augmenting the seed costs \(O(p)\) slots, and the two-circle comparison gives \(4^{-d}\). In particular
\[
 \|\sigma_{B_1}-\sigma_{B_2}\|_1
 \le C p\,e^{C_\theta p+(\theta+\gamma)R-(\log4)d}
          + C e^{Cp-(c-\gamma)R/2}.
\]
Choosing \(R\) to be the integer part of \((\log4)d/[2(\theta+\gamma)]\) proves the claim for fixed \(\theta>0\). The same argument passes to the vacuum without requiring a uniform full trace.

Any local form \(Q\) for which \(W^{-1}QW^{-1}\) is bounded can be paired with this weighted state difference by trace duality, in particular polynomially growing local electric operators diagonal in representation or finite products with bounded smooth finite-band multipliers. This is an equal-time state result; it does not localize either full time-evolved stress leg. The buffer must beat a term growing at least in this estimate with the number of marked links, and the small magnetic interval and kernel constants are not physical-scale uniform. In three spatial dimensions a fixed physical block has a number of links of order \(a^{-3}\), while a fixed physical time collar supplies at most order \(a^{-1}\) native steps. This estimate alone cannot transfer to that block even before coupling deterioration; no inverse-fifth sum or gap follows. The established Maxwell, log-soft and bright thermal controls remain compatible.

**Decision.** Joint representation tails and growing-footprint weighted state comparison are paid in this restricted setting. The remaining limiting obstacle is a source-weighted comparison that costs much less than all marked links at physical scale, and not a sharper estimate for the generic local-state norm of this near-electric regime. Preserve the frozen manuscript and move to a source-specific mechanism or originality work next.

[Exact internal replay](verify-wilson-joint-spin-weighted-cooling-2026-12-22.mjs) checks representation twirls at rational exponent, correlated joint positive mixtures, total-grade count and the weighted tail/rank tradeoff. Analytic likelihood and two-circle arguments, not the arithmetic test, establish the native result.
