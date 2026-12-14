# The true Gauss covariance pays the long-distance momentum part of Wilson stress

December 14, 2026 UTC · Track A C/D1 · exact base dfec0f5586a2989d4812be665db01247f636f612. Filled periodic cubic spatial compact SU(2), \(4\mid L\), \(L\ge16\). Original period, time refinement and then hot-electric comparison at each fixed spatial lattice. All interacting expectations are in the unchanged reduced Wilson law. This is an equal-time conditional result and a localization of its complement, not a calibrated thermal spectral statement.

**Advance.** Given the actual compact position field, even local momentum observables have a square-covariance gain. The true Gauss projection has a spatially averaged squared tail \(O(R^{-3})\) in three dimensions, uniformly over the nonflat connection before that spatial average. Combining the two pays the momentum fluctuation contribution to the separated **whole native signed stress** and to the regular neutral correction in spatial square norm. At fixed physical separation it tends to zero after the ordered hot limit and spatial refinement. The remaining contribution is a covariance of continuous position means. Those means have explicit local approximations, but their covariance is not thereby controlled.

## 1. Polynomial locality for the actual constrained momenta

Let \(U\) be the compact spatial links, \(O_e=\operatorname{Ad}U_e\), and \(D_U v(e)=v_x-O_e v_y\) for a stored edge \(e:x\to y\). For the [true reduced Wilson Gibbs law](2026-12-14-wilson-hot-gauss-dynamics.md), \(p\mid U\) is the centered Gaussian with covariance \(C_U=\mathsf P_U/2\), where \(\mathsf P_U\) is the orthogonal projector onto \(\ker D_U^*\). No rank-uniform lower bound on the covariance of a fixed local set of edges is assumed. Work first on full edge coordinates; the estimates are gauge-invariant and descend. Let \(d_E\) be graph distance on links, adjacent when they share a vertex. Use \(A_U=D_U^*D_U\) on vertex vector fields and \(B_U=D_UD_U^*\) on edge vector fields. Their positive spectra agree, with multiplicities, and \(B_U\) is supported at distance at most one on the link graph. Their spectra lie in \([0,12]\).

For every \(U\), the vertex heat trace is bounded by three times the free scalar heat trace. Indeed \(A_U=6-\mathcal A_U\), where \(\mathcal A_U\) sums orthogonal parallel transports on six nearest neighbors. Expand \(e^{-6t}e^{t\mathcal A_U}\) in paths. On a return path the matrix trace of the transport is \(\le3\); nonreturn paths do not enter the trace, and the scalar weights are nonnegative. This supplies the upper per original spatial vertex, including constant scalar modes:
\[
 {1\over L^3}\operatorname{Tr}(e^{-t A_U})
 \le C\big(t^{-3/2}+L^{-3}\big)\qquad(t\ge1).
 \tag{1}
\]
For completeness, the scalar cubic eigenvalues are \(\sum_i4\sin^2(\pi k_i/L)\); comparing the one-dimensional sums to a Gaussian on \(|k_i|\le L/2\) proves (1). Use \(1_{s\le b}\le e\,e^{-s/b}\) on nonnegative eigenvalues to bound their counting measure at \(0<b\le1\), with no uniform spectral gap or inverse assumed.

For integer \(M\ge1\) put
\[
 k_M(s)=\left(\frac{\sin(M\vartheta/2)}
                   {M\sin(\vartheta/2)}\right)^2,
 \qquad \cos\vartheta=1-s/6,\quad k_M(0)=1.
\]
It is a polynomial in \(s\) of degree \(M-1\) by the finite Fejér sum, and on \([0,12]\) satisfies \(0\le k_M\le\min(1,12/(M^2s))\) with the usual convention at zero. Let \(J_{U,M}=k_M(B_U)^2\). It is positive, \(J_{U,M}\ge\mathsf P_U\), equals one on \(\ker B_U\), and has no matrix elements at link distances greater than \(2(M-1)\). The trace bound
\[
 {1\over L^3}\operatorname{Tr}(J_{U,M}-\mathsf P_U)\le C M^{-3},
 \qquad 1\le M\le L,                                         \tag{2}
\]
holds for every connection. On positive eigenvalues sum \(k_M(s)^2\), using (1) below \(M^{-2}\) and dyadic shells between \(M^{-2}\) and one: the term \(2^{-2j}\) from the mask pays the counting growth \(2^{3j/2}\). Above one use the bounded rank and \(O(M^{-4})\); the finite-volume \(L^{-3}\) term is dominated by \(M^{-3}\). The common zero eigenvalues of \(B_U\) and the exact projection cancel; a small or singular covariant mode is **not** made invertible by hand.

Since \(0\le J_{U,M}-\mathsf P_U\le I\), its Hilbert–Schmidt norm squared obeys the same bound before taking the root. For \(d_E(e,f)>2(M-1)\) the matrix of \(J_{U,M}\) is zero. Under the actual translation-invariant position marginal \(\nu_z\), average over origins at any fixed edge orientation to obtain
\[
  \mathbb E_{\nu_z}\sum_{f:d_E(e,f)>R}\|C_U(e,f)\|_{\rm HS}^2
  \le {C\over(1+R)^3},\qquad 1\le R\le L.                  \tag{3}
\]
Take \(M\) proportional to \(R\) but small enough that the polynomial is supported inside the separation. The orientation count is bounded by the full edge trace divided by \(L^3\), even without using rotation invariance. The estimate is not a pointwise-in-\(U\) bound at one edge; that would not follow from (1). At \(R=0\) the bound follows from \(C_U^2=\tfrac12 C_U\).

## 2. Even tests have an absolute covariance gain

Let \(f_x(U,p)\), \(g_y(U,p)\) be local observables, with momenta in uniformly bounded edge neighborhoods of centers \(x,y\). For fixed \(U\) assume each is even under reversing all of its momentum arguments, and its momentum Hessian is bounded by \(H_f,H_g\), respectively. Polynomially growing values with bounded Hessians are allowed. Write \(C_{xy}\) for the cross block between their momentum supports. At fixed \(U\), interpolate the joint law of the two lists of variables from block independence to their true covariance by scaling only \(C_{xy}\) by \(v\in[0,1]\). All such block matrices are positive semidefinite by convexity; add independent small diagonal covariance when needed, then remove it by continuity and Gaussian integrability.

The Gaussian differentiation identity (see [Voigtlaender's general Price theorem](https://arxiv.org/abs/1710.03576)) gives the first derivative of the product expectation as \(\sum_{ij}(C_{xy})_{ij}E_v[\partial_i f_x\partial_j g_y]\). At \(v=0\) it is zero: each first derivative is odd in its own centered block. Applying the identity again gives the second derivative with the two Hessians and two cross-covariance factors. Bounded block dimensions and fixed derivative bounds then give
\[
 \left|\operatorname{Cov}(f_x,g_y\mid U)\right|
 \le C H_fH_g\,\|C_{xy}\|_{\rm HS}^2.                        \tag{4}
\]
This works when supports overlap as well, since at \(v=1\) the joint law of two copies may be singular but the approximation remains legitimate. For odd marks the linear derivative does not generally vanish; one cannot replace it by the square gain. Gaussian Poincaré alone would bound a conditional variance of a normalized sum but would not give (3)–(4) for the **absolute tail**.

Use (3), bounded support multiplicity and row and column sums of the resulting positive covariance envelope. For fixed supports of radii at most \(r_0\), with separated weights \(\operatorname{dist}(\operatorname{supp}b,\operatorname{supp}c)>R+2r_0\), this proves
\[
 \left|\mathbb E_{\nu_z}\operatorname{Cov}
       \!\left(\sum b_x f_x,\sum c_y g_y\mid U\right)\right|
 \le C H_f H_g (1+R)^{-3}\|b\|_{\ell^2}\|c\|_{\ell^2},
 \qquad 1\le R\le L .                                      \tag{5}
\]
No separation is needed for the corresponding bounded square-norm estimate with factor \(C\) rather than the tail. One may take the absolute value of each conditional covariance **before** integrating, so no favorable cancellation between gauge configurations is assumed.

## 3. Original signed stress and the corrected neutral force

The literal unmodified site stress \(S_x\) has a kinetic quadratic term with the exact endpoint half-weights and the magnetic corner-averaged term involving \(U\) alone. For fixed \(U\) the latter is deterministic and the former is even with bounded Hessian. Thus (5) applies directly to the momentum contribution to the covariance of the **whole** signed source. For normalized smooth packets at physical separation \(R_{\rm phys}>0\) take \(R\) of order \(R_{\rm phys}/a\) on the torus, with fixed physical circumference and mesh \(a\). The conditional momentum contribution tends to zero like \(O((a/R_{\rm phys})^3)\) in these literal hot units. The full covariance satisfies the exact decomposition
\[
 \operatorname{Cov}_{\pi_z}(S_b,S_c)
 =\mathbb E_{\nu_z}\operatorname{Cov}(S_b,S_c\mid U)
   +\operatorname{Cov}_{\nu_z}(\mathbb E[S_b\mid U],\mathbb E[S_c\mid U]).
\]
The preceding calculation handles the first term only; it keeps the signed cancellation between the retained kinetic and magnetic means entirely in the second term.

For the [ordinary neutral Wilson correction](2026-12-14-wilson-hot-neutral-adiabatic.md), \(N_p=\Pi\{F_p,Z_p\}\) with fixed nonresonance mask and the exact local action-angle primitive \(Z_p\). Momentum reversal \(\Theta\) is anti-Poisson, reverses \(L_0\), and \(Z_p\) is odd by its reciprocal-frequency construction (equivalently pair the opposite Fourier modes). Then \(\{F_p,Z_p\}\) and its torus-average \(N_p\) are even, smooth with bounded derivatives under the fixed mask. Thus (5) holds for their conditional momentum innovations as well, with the declared cutoff-dependent constant.

For the finite-time corrected neutral mark \(\widetilde N_p=N_p-z\Gamma_T\), use its even part \(\widetilde N_p^+=(\widetilde N_p+\Theta\widetilde N_p)/2\). This preserves the drift and approximation estimates of the preceding result because \(\Theta\) preserves \(\pi_z\) and anticommutes with \(L_z\). The actual free-flow differentiation of each local integrand composing \(\Gamma_T\) costs \(O_\theta(1+t+t^2)\) through second momentum derivatives, by bounded local derivatives and compact matrix exponential derivatives (valid also at zero momentum). Thus its Hessian is \(O_\theta(T^3)\) for \(T\ge1\), and support stays bounded since the free flow acts independently on links. Equation (5) holds for \(\widetilde N_p^+\) with the explicit squared factor \(C_\theta(1+zT^3)^2\) in place of the fixed bound; for \(T=z^{-1/2}\) this is finite at fixed \(z\) but **not uniform as \(z\downarrow0\)**. Parity is needed here; it would be wrong to assign the square-covariance bound to an arbitrary time-asymmetric corrector.

## 4. Explicit finite-radius approximation of the unpaid means

For any of these bounded even local corrections, define \(m_x(U)=E[f_x\mid U]\) and \(m_{x,M}(U)\) by replacing just the Gaussian covariance on its momentum support by \((J_{U,M}/2)|_{\mathrm{support}}\). This is a legitimate Gaussian on that finite support even though it is not the true Gauss law. It is used only as an approximation of the mean, not as a replacement for the interacting measure. The positive difference of the two covariances permits adding an independent centered Gaussian and applying a second-order Taylor estimate:
\[
 |m_x(U)-m_{x,M}(U)|
 \le C H_f\operatorname{Tr}_{\mathrm{support}}(J_{U,M}-\mathsf P_U).
\]
By (2) and translation averaging its \(L^1(\nu_z)\) norm is \(O(H_f M^{-3})\), and its \(L^2\) norm is \(O(H_f M^{-3/2})\) by the bounded local trace. The approximation uses only links within radius \(O(M+r_0)\), because each term in the polynomial for the covariance is a sequence of local link steps. For pairs of bounded marks the covariance error on replacing both means is \(O(M^{-3})\); it is **not** a summable \(3+\epsilon\) tail in three dimensions. For the native quadratic kinetic mean the same trace estimate is exact at first order; those local means are uniformly bounded as well.

This isolates an actual configuration-only problem of the nonflat Wilson law, not an instruction to assume these finite-radius means have independent exteriors. Neither the momentum projection tail nor the truncation error controls correlations of the continuous position marginal itself. In particular the calculations do not pay the actual time-evolved second mark or the absolute low-frequency stress moment. The free Maxwell comparison already has a projection tail, so this cannot by itself imply a gap; no elimination of hidden neutral states or exclusion of logarithmically soft spectra is inferred. A useful next test is an actual continuous-field covariance mechanism for the localized means with enough summability to survive the three-dimensional borderline and with the signed kinetic/magnetic cancellation intact.

[Executable checks](verify-wilson-hot-gauss-momentum-tail-2026-12-14.mjs): noncommuting return-path trace comparisons, 16,032 Fejér polynomial/bound checks, scalar lattice spectral sums on four tori, and 84 even Gaussian covariance controls. They check the algebraic inputs; they are not external review or a simulation of the long-distance interacting position marginal.
