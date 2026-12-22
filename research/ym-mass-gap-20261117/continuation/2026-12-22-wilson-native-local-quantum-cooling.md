# Native Wilson cooling in local quantum trace norm

December 22 UTC · A1/A3/C/D1 · same exact anisotropic compact SU(2) Wilson steps at fixed \(\beta>0\) and finite nonzero near-electric magnetic interaction (choose the construction with block minimum \(m\ge3\)) as the [two-circle switch](2026-12-22-wilson-two-circle-local-cooling.md). This comparison includes off-diagonal local link measurements, not just the diagonal coordinate laws. It does not claim a physical weak-bare continuum estimate.

**Theorem.** Let \(F\) be a fixed finite set of spatial links, \(p=|F|\ge1\). Extend the original physical Gibbs and vacuum densities by zero outside the Gauss sector before taking the ambient link partial trace. With a shared arc of original steps containing a marked slice strictly inside one common block, and \(d\) coarse buffer hyperedges from its enlarged footprint to either unmatched boundary, the two reduced states satisfy, for every fixed positive integer \(k\),
\[
 \|\rho_{B_1,F}-\rho_{B_2,F}\|_1
 \le C_{\beta,s,F,k}\,4^{-kd/(3p+k)} .
\]
The same bound holds with the vacuum on the right. It is uniform in enclosing spatial volume and in the longer period, for the stated common-arc geometry. Constants are not uniform in the bare parameters or a physically growing \(F\). This pays the *state* comparison, not a simultaneous comparison of the entire evolved stress or its inverse-fifth sum.

## 1. Exact seam translation becomes a bounded local likelihood

Use the [strictly positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) in the kinematic link space with site block \(L=M C_\beta M\), \(M=\exp[(s/2)\sum_p\chi_1(U_p)]\). The physical density of period \(B_j\) is \(L^{B_j}\Pi/Z_{B_j}\), with the original Gauss projection \(\Pi\). Write \(X\) for the spatial slice at the mark and \(Y\) for its next native neighbor. Gauss averaging can be placed at each coarse seam since \(L\) is gauge invariant and all these projections lie in the same contiguous string of \(L\) factors away from the insertion. It is not moved through an arbitrary marked operator. Choose the marked slice away from the coarse seam, so the \(X\)-to-\(Y\) kernel is the unprojected fine kernel \(M(X)M(Y)\prod_e k_\beta(X_eY_e^{-1})\). The other original steps and projectors are unchanged.

For \(h=(h_e)_{e\in F}\), let \((U_h\psi)(X)=\psi(h^{-1}X)\) on these supports and \(M_f\) multiply by \(f(X_F)\). For a bounded complex \(f\),
\[
 \operatorname{Tr}(\rho_{B_j} M_f U_h)
 =\mathbb E_{B_j}\left[f(X_F)\,
   \frac{M(h^{-1}X)}{M(X)}
   \prod_{e\in F}\frac{k_\beta((h_e^{-1}X_e)Y_e^{-1})}
                        {k_\beta(X_eY_e^{-1})}\right].
\]
Indeed in the cyclic trace the kernel edge after the insertion starts at \(h^{-1}X\); the other side of the insertion still ends at \(X\). This changes the spatial *half*-factor on that side only, plus the kinetic kernels indicated. No signed coordinate distribution and no insertion of a Gauss-noninvariant observable as a physical operator are assumed: the ambient pairing with the unchanged physical density is precisely what defines the reduced state. All ratios are smooth, local and bounded uniformly in \(h\) at fixed \(\beta,s,F\), because the one-step Wilson density has a strictly positive minimum and only plaquettes incident on \(F\) enter the half-action ratio. The \(Y\) readout and the neighboring links add a fixed finite footprint to the seed. Arrange the marked \(X,Y\) inside the common block or increase the buffer by one block to cover any boundary value.

The two-circle result applies to that exact bounded complex likelihood, on both original full ensembles. It yields
\[
 \left|\operatorname{Tr}((\rho_{B_1,F}-\rho_{B_2,F})M_fU_h)\right|
 \le C_{\beta,s,F}\,\|f\|_\infty\,4^{-d}
\]
uniformly for all translations. This is stronger than applying ordinary coordinate covariance to \(f\) alone. At any fixed torus \(B_2\to\infty\) in the original physical trace selects the true vacuum, so its reduced-state estimates follow with the same constants.

## 2. Uniform local representation tails without differentiating an unbounded trace

For a single link \(e\) and any unit Lie-algebra basis direction \(\xi\), write \(U_{\exp(t\xi)}=e^{itL_{e,\xi}}\) (the overall sign does not matter). Put \(f=1\) in the same single-link ratio. For each fixed \(r\), its \(t\)-derivatives through order \(r\) for real \(t\) are uniformly bounded by finite \(C_{\beta,s,r}\) independently of fields, volume and period. The denominator does not depend on \(t\); the shifted smooth kernel and adjacent plaquettes have bounded derivatives on compact factors.

Consequently
\[
 \operatorname{Tr}(\rho_{B_j}|I-U_{\exp(t\xi)}|^{2k})
 \le C_{\beta,s,k}|t|^{2k}.
\]
The left side is the centered \(2k\)-fold finite difference of the trace of translates, with the conventional overall sign: \((1-z)^k(1-z^{-1})^k\) expands into their Laurent polynomial. Repeated integration of bounded derivatives of the **bounded likelihood** gives the estimate. Fatou in the positive spectral measure of \(L_{e,\xi}\) gives \(\operatorname{Tr}\rho_{B_j}|L_{e,\xi}|^{2k}\le C_{\beta,s,k}\); no differentiability of the original state in an unbounded-operator norm is used.

In each link irrep of Casimir \(\lambda_n=n(n+2)\) in the stipulated normalization, \(\sum_{\alpha=1}^3L_{e,\alpha}^2=\lambda_n I\). For a unit vector within the irrep, scalar Jensen in each \(L_{e,\alpha}^2\) and for their three scalar expectations gives
\(\sum_\alpha\langle |L_{e,\alpha}|^{2k}\rangle\ge3^{1-k}\lambda_n^k\).
The generators preserve their irreps, so summing over them yields the same form bound on the full link. The single-link irrep tails in each original state obey \(\Pr(n_e>R)\le C_{\beta,s,k}(R+1)^{-2k}\). This extends to the vacuum by bounded projection convergence. A union bound on commuting link projections gives \(C_{\beta,s,k}p(R+1)^{-2k}\) for the discarded probability of the all-link cutoff \(P_R\) on \(F\), without independence or a new cutoff in the dynamics.

## 3. Upgrade the finite representation test to trace norm

For arbitrary \(\|Q\|\le1\) on the local ambient link Hilbert space let \(Q_R=P_RQP_R\), with coordinate kernel \(q_R(x,y)\). Peter–Weyl gives the constant diagonal of \(P_R\) as \(D_R^p\), \(D_R=\sum_{n=0}^R(n+1)^2\le C(R+1)^3\). Applying \(Q_R\) between the two finite-dimensional evaluation vectors bounds \(|q_R(x,y)|\le D_R^p\); this is not a sum over pairs of basis coefficients. The exact identity
\[
 Q_R=\int_{SU(2)^F} M_{q_R(x,h^{-1}x)}U_h\, dh
\]
follows from invariance of Haar by changing \(y=h^{-1}x\). The preceding uniform local likelihood bound therefore controls its pairing by \(C_{\beta,s,F}(R+1)^{3p}4^{-d}\). There is no approximation error on \(Q_R\) itself. The two discarded tails cost at most \(C_{\beta,s,F,k}(R+1)^{-k}\) by the [gentle projection inequality, Winter Lemma 6](https://arxiv.org/pdf/quant-ph/9807019#page=4) in trace norm, or directly by splitting a purification into its orthogonal projected and discarded components. Choosing \(R+1\) of order \(4^{d/(3p+k)}\) and taking the supremum over \(Q\) proves the result.

**Decision.** This pays the previously unpaid **off-diagonal local state** comparison at genuine finite magnetic strength in the original native near-electric transfer. The improvement is not obtained by looking at more correlation time snapshots or by supposing small global heat trace. It covers bounded off-diagonal and gauge-restored local readouts and gives explicit representation tails for unbounded local-domain arguments, but it does not by itself pay a physically growing block, an arbitrarily long frequency detector, both unbounded stress legs, or the continuum/isotropic target. The constants depend on the one-step link-kernel lower bound and on near-electric block subcriticality; neither is uniform along the prescribed physical path. The exact bright thermal example, Maxwell and log-soft controls are compatible. Next mechanism must improve source-weighted physical-scale control rather than optimize \(k\) or this restricted interval.

[Exact internal replay](verify-wilson-native-local-quantum-cooling-2026-12-22.mjs) checks the signed multiplication-translation integral on finite product groups, a positive finite native loop's localized translation likelihood, difference-moment cancellation, and the cutoff budget. This is not a Wilson simulation or external review.
