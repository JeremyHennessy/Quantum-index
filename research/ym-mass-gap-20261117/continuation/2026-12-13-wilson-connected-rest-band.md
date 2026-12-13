# A connected strong-coupling rest-stress band on the actual compact Wilson torus

December 13, 2026 UTC · Track A C/D1 · exact base 263d21f1f821a2d7e1bb2fb698ec7173029525be. Actual ordered time limit at fixed spatial mesh; original period and full Gauss law. Not a continuum estimate.

**Result.** The complete signed **rest** source on a genuinely interacting cubic Wilson torus has a connected volume-uniform quartic band bound down to \(\epsilon\) of order \(g^2/\Delta\), in the declared strong-coupling region. Its neutral virtual source also approximates it in the connected band norm above that crossover. Previously the corresponding small-\(g\) debit normalized by the full number of plaquettes; the present bound uses its square root, with no independent-exterior assumption. The key new bridge is an exact bounded local quantum insertion in the positive compact Wilson path law, valid even for the nonmultiplication operators in the neutral normal form. Sub-crossover frequencies and the simultaneous continuum limit remain open.

## 1. Actual setting and spectral norm

Use the actual time-refined Wilson Hamiltonian \(H=K+gV\), \(K=\Delta\sum_e C_e\), \(C_e=-\Delta_e\) on the unit quaternion rotor; \(\kappa=1/(2\Delta)\). On a finite spatial cubic torus of sides at least four, take the standard \(V=\sum_{p\in\mathcal P}(1-w_p)\) with normalized Wilson plaquette trace \(w_p\). Work on the physical Gauss subspace. Assume \(0\le \kappa g\le10^{-7}\), \(B\ge48\kappa\) and \(N=|\mathcal P|\). Keep the literal \(S=K-gV\) at spatial momentum zero, as in the [exact neutral normal form](2026-12-13-wilson-collective-rest-neutral-virtual.md). This is not a replacement effective H. For \(J=[\epsilon,\Omega]\subset(0,\Delta/2]\) use the original balanced band norm
\[
 \|A\|_{J,B,*}^2=\frac1{Z_B}\!
 \sum_{E_m-E_n\in J}e^{-B(E_m+E_n)/2}|A_{mn}|^2 .
\]
The positive oriented original Gibbs norm on the same band is at most \(e^{B\Omega/4}\) times this norm. Neither norm restricts the common thermal energy. Positive frequency is the only restriction in \(J\); centering scalars does not change it.

## 2. Bounded link operators have exact local Wilson bridge scores

Use the exact original path construction of [thermal bridge regeneration, §§1–2](2026-12-12-wilson-thermal-bridge-regeneration.md): \(B=M\ell\) for even \(M\ge4\), \(12\kappa\le\ell\le24\kappa\), product Brownian bridge seeds, coarse anchors, and a final gauge rotation integrated with independent site-Haar variables. With them included, the positive law has the verified Dobrushin row bound \(q_*=1/8\), and joint influence steps cover at most one time block and four spatial units. No independence under the actual path law is asserted.

Let \(A\) be a bounded gauge-invariant operator supported on a fixed finite set of links \(X\) upstairs, tensored with identity outside \(X\). Insert it between two coarse blocks at time \(t\). Condition on the \(X\) endpoints at \(t-\ell,t+\ell\), the gauge-seam variables, and on the outside links' full paths in those two blocks. Keep all plaquettes touching \(X\), in their actual stopped exterior histories. They now form a bounded time-dependent multiplication potential \(W_X(s,x)\) on the compact \(X\)-coordinates, with \(\sup |W_X|\le b_X=g\,\#\{p:p\cap X\ne\varnothing\}\) after removing the common magnetic scalar. Terms independent of \(X\) cancel from the ratio. Denote the two positive nonautonomous heat kernels on these blocks by \(K^-_X,K^+_X\). Write their boundary-to-interior sections as \(u_-,u_+\), with row/column orientation chosen for the actual thermal trace. The two-block unmarked denominator and the inserted numerator are exactly
\[
 {\cal D}_X=\langle u_-,u_+\rangle,\qquad
 {\cal N}_{X,A}=\langle u_-, A u_+\rangle .
\]
For smooth finite-rank \(A\), this is obtained by fixing the exterior Brownian trajectories in the ordinary Feynman–Kac integrals of the two kernel pieces, then inserting the kernel of \(A\) solely on \(X\) at the shared time. The local time-dependent kernel construction follows from the bounded-potential Dyson expansion or time slicing; the absolute weight is between \(e^{-\ell b_X}\) and \(e^{\ell b_X}\) times the free kernel, including the actual bridge ends. For an arbitrary bounded \(A\), approximate by \(P_j A P_j\) with product spectral cutoffs on \(X\), commuting with the gauge actions. The boundary sections are in \(L^2\); the integrands converge pointwise in this expression by strong convergence with uniformly bounded operator norms. The inequalities below give a common integrable envelope. The cutoffs are a proof of the identity, not a truncation of the measured Gibbs law.

Let \(k^{X}_{2\ell}\) be the free product heat kernel. The exact scalar score \(F_A={\cal N}_{X,A}/{\cal D}_X\) can be complex. Its modulus is bounded by
\[
 |F_A|\le
 e^{4\ell b_X}\|A\|
 \frac{\sqrt{k^X_{2\ell}(x_-,x_-)\,k^X_{2\ell}(x_+,x_+)}}
      {k^X_{2\ell}(x_-,x_+)}
 \le C_{|X|}\|A\|. \tag{1}
\]
The first inequality is just the two endpoint \(L^2\) heat norms and the positive unmarked denominator lower, each with its own exponential. The second uses the compact Haar heat kernel bound uniform at \(\ell/\kappa\ge12\). If an outside endpoint is gauge-rotated at the seam, hold that variable fixed in this calculation, then integrate it in the **original** law. The score is measurable in the actual exterior, within the two blocks and the plaquette halo of \(X\), including the necessary gauge endpoints. It is a legitimate signed score, not required to define a probability. In particular \(F_1=1\).

For two insertions whose two-block interiors are disjoint in time, condition on the common exterior of the two rectangles, retaining the boundary anchors. There is no plaquette term depending on deleted variables in both, as the interiors are separated in time. The marked and unmarked kernels factor conditional on that exterior and give exact expectation of \(F_A F_D\) under the original positive law. The one-insertion marginal is the same score since the absent rectangle integrates without changing the exterior law. This also works when two rectangles share one *kept* boundary anchor, or one ends at the gauge seam. Thus the connected Euclidean two-point function is **the full covariance**, not just the covariance of innovations for a given exterior. This is the step that covers \(A=\Gamma^jW\), \(U_2\), and the finite commutators, not just multiplication or the special electric score.

## 3. Summable spatial covariance at the original midpoint

At \(\tau=B/2\) the two marked interiors are disjoint, including \(M=4\) with centers at blocks 1 and 3. For sources anchored at \(x,y\) with uniformly bounded link supports and halo radius \(r\), their score support distance is bounded below by \((M/2-4)_+\) in time and by \((d_{\rm sp}(x,y)-2r)_+/4\) in the spatial influence graph. The conservative time loss includes adjacent anchors and the possible end-of-period gauge node, not a time jump. For separated supports use the existing bounded-score Dobrushin comparison, with its fixed support cardinalities. At graph distance zero use the trivial bounded covariance estimate, equivalent to the same bound with a larger constant. Take the maximum of the two distance bounds, then use \(\max(u,v)\ge(u+v)/2\) and sum the spatial exponential on the three-dimensional torus. For any anchored family \(A_x\) with the same uniform radius (bounded number of labels per spatial site), with \(\sup_x\|A_x\|\le a\),
\[
 \left\|\frac1{\sqrt N}\sum_x \zeta_x A_x\right\|_{J,B,*}
 \le C_r a e^{-c B/\kappa},\qquad |\zeta_x|\le1,\qquad c=\frac{\log 8}{192}. \tag{2}
\]
Here use the appropriate family size \(N\) (or a comparable spatial normalization). To see the exponent, the squared norm is at most the full midpoint variance of the centered sum, with each row of the absolute covariance bounded by \(C_r a^2 q_*^{(M/2-4)_+/2}\). Since \(M\ge B/(24\kappa)\), take the square root. The spectral identity for the centered sum includes the full original \(Z_B\); no global heat trace smallness is used. The spatial bound holds before taking a thermodynamic limit and without translation invariance of the choice of bounded local marks; no constraints on the Fourier phases are needed. This argument replaces the coherent \(N^{-1}\) norm for the bounded normal-form terms by a genuine connected \(N^{-1/2}\) norm.

## 4. Charge the complete signed rest mark without sacrificing connected scaling

Use the exact \(\mathcal E,\Gamma,B_1,U_2,L_2,L_3,A_2,Q\) from the [neutral normal form](2026-12-13-wilson-collective-rest-neutral-virtual.md#2-exact-local-charge-elimination-through-the-neutral-correction). In particular \([K,\Gamma W]=(I-\mathcal E)W\), \(\mathcal E\Gamma W=0\), \(\|\Gamma W\|\le b\|W\|\), \(b=\pi/(2\Delta)\), and \(\Gamma\) does not spread link support. Let \(D(W)=[V,W]\). On true physical transitions with Bohr difference \(\omega\) the exact repeated identity is
\[
 [(I-\mathcal E)W]_{mn}
   =\omega^L(\Gamma^L W)_{mn}
      -g\sum_{j=1}^L\omega^{j-1}
                  [V,\Gamma^j W]_{mn}. \tag{3}
\]
The first step is \([H,\Gamma W]-g[V,\Gamma W]\); subsequent steps use \(\mathcal E\Gamma^j W=0\). The actual rotor domain statements are those of the exact prior homological identity. This is a telescoping operator identity in genuine eigenvectors, not a new small-divisor condition on K labels assigned to the true states.

Apply (3) to a sum of local \(W_x\), normalize by \(\sqrt N\), and use (2) for each family. All \(\Gamma^j W_x\) keep the old support, and \([V,\Gamma^j W_x]\) adds only neighboring plaquettes with uniformly bounded count and norm. Since \(b\Omega\le\pi/4<1\), the remainder tends to zero in the true connected band norm, and the absolute geometric sum gives the extra factor \(C_r g/\Delta\) for the charged part, **without** losing the volume normalization or the original midpoint factor. Applying a single charged estimate in isolated sites and then a triangle inequality across all sites would not give this result.

Finally use the exact positive-frequency source identity
\[
 (S-2g^2U_2)_{mn}
 = 2Q_{mn}-2g\omega (B_1)_{mn}
   +2g^2[(I-\mathcal E)A_2]_{mn}-2g^3(L_3)_{mn}.
\]
The residual is \([H,Q]=g^4[V,L_3]\), so the unbounded \(Q\) is paid only through a **bounded local** family and \(1/\epsilon\); there is no norm estimate of an unbounded unsmoothed operator. Every displayed bounded aggregate decomposes into plaquette-rooted terms of at most four connected plaquettes. This follows by expanding the literal commutators and assigning each to its root plaquette; commuting once unions a plaquette that intersects the preceding support, and \(\mathcal E,\Gamma\) keep it. The norms per root are \(O(\Delta^{-1})\) for \(U_2,B_1,A_2\) and \(O(\Delta^{-2})\) for \(L_3,[V,L_3]\), uniformly under bounded adjacency. This is the same local counting as in the normal form, now used per root rather than in a coherent density bound. Using (2) and (3) yields
\[
 \left\|\frac{S-2g^2U_2}{\sqrt N}\right\|_{J,B,*}
 \le C e^{-c B/\kappa}
      \left(\frac{g^4}{\Delta^2\epsilon}
            +\frac{g^2\Omega}{\Delta^2}
            +\frac{g^3}{\Delta^2}
            +\frac{g^4}{\Delta^3}\right),
 \quad
 \left\|\frac{2g^2U_2}{\sqrt N}\right\|_{J,B,*}
 \le C e^{-c B/\kappa}\frac{g^2}{\Delta}. \tag{4}
\]
All constants are independent of the torus at fixed local geometry. In particular for \(\epsilon\gtrsim g^2/\Delta\) the **whole actual** rest weight per connected spatial normalization is \(O(g^4/\Delta^2)e^{-2cB/\kappa}\) in the balanced band. When \(\epsilon\gg g^2/\Delta\), \(\Omega=o(\Delta)\), and \(g/\Delta\to0\), the approximation error in (4) is small compared to the indicated absolute scale. It is not necessarily relative to the actual virtual weight. For the original oriented norm multiply the norm bound by \(e^{B\Omega/4}\); for example \(\Omega\le4c\Delta\) still leaves uniform exponential times the norm, with exponent at least \(cB/(2\kappa)\).

## 5. Controls, attribution and next dependency

The [reproducible checks](verify-wilson-connected-rest-band-2026-12-13.mjs) check 300 actual compact SU(2) heat/projector ratios (126 negative), 512 exact stopped sums versus a separate matrix thermal trace on a finite comparator retaining its seam, 875 rational commutator entries, and the uniform row sum on 75 torus cases. The sign-changing first irrep insertion cannot be treated as a probability. The proof uses the true positive path only for the surrounding conditional glue. Primary machinery: [Kogut–Susskind compact link Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395), [Rebeschini–van Handel, comparison bounds](https://arxiv.org/pdf/1308.4117), [bounded-potential Brownian kernel construction](https://arxiv.org/pdf/quant-ph/9505012#page=12), and [Abanin–De Roeck–Ho–Huveneers integer-charge normal form](https://arxiv.org/pdf/1509.05386#page=9). The connected original signed band synthesis and exact signed local bridge representation are the scoped applications here; no originality claim for those established techniques.

Neither the midpoint bound nor the frequency weighting pays the zero-frequency limit at fixed \(g\). For example, measures of the same exponentially small total midpoint mass concentrated at positive \(\delta\downarrow0\) have an unbounded inverse-\(5/2\) moment. The actual neutral operator still requires a source-specific soft-band estimate; the finite [mixed-parity positive Wilson line](2026-12-13-wilson-zero-slope-leading-weight.md) is not null. The Dobrushin condition is quantitatively strong magnetic weakness and cannot be carried into native logarithmic coupling by notation. Maxwell, gapless logarithmic tails, coherent curvature, and hidden neutral states are not ruled out by this strong-regulator band theorem. This proves connected volume scaling on a genuine interacting torus, not physical normalization of the full moving-cone stress, the continuum inverse moment or a common mass gap. A decisive next target is the retained \(U_2\) covariance below the crossover, or a non-Dobrushin relative score on the actual logarithmic-coupling law, preserving both endpoint weights.
