# Actual Wilson weight of a strong forced center sheet

December 19 UTC · Track A C/D1 · fixed original isotropic Wilson lattice, periodic sides even and at least four. This moves the previous fixed-background estimate into the **original normalized Wilson law** for one specified strong nontrivial cohomology sector. It does not estimate the full infrared response.

## 1. Cancel the mandatory sheet in the comparison measure, not in the observable

Write h for the cohomology class dual to one (2,3) torus and t for its primal coclosed representative on (0,1) plaquettes at fixed coordinates 0 and 1. Project links to SO(3), denote the projected configuration Q, and write b_p = β |tr U_p|/2. Let η be the sign bits of any choice of lifts. On the measurable sector where δη=0 and [η]=h, the pushforward densities of ordinary Wilson and externally t-twisted Wilson with respect to the same product SO(3) Haar measure are proportional respectively to
\[
 e^{\sum b_p}K_h,\qquad e^{\sum b_p}K_0,\qquad
 K_k=\sum_{d\in k,\; \delta d=0} e^{-2\sum_{p\in d}b_p}.
\]
The proportionality factor before normalization is identical: changing lift by link signs adds δz with the same multiplicity in every coset. Twisting the action adds t to the sign bits but changes no magnitudes or projected Haar measure. In particular \(K_0\ge1\). These are full periodic affine classes, not all solutions of the local cube constraint. For the classical SO(3)–center decomposition and the extra global constraints see [Alexandru–Haymaker, §§2–3](https://arxiv.org/pdf/hep-lat/0009011#page=2).

The external comparison has \(0<Z_t/Z\le1\). To see this, use axis 0 as the transfer direction **only in the partition comparison**. The representative t is on one temporal step precisely where spatial direction-1 links cross a coordinate cut. The last ordinary step into the periodic endpoints is replaced by the time-step kernel with one endpoint transformed by the unitary J that multiplies those spatial links by −1. In temporal gauge, the remaining temporal integration is the same Gauss projector, since this transformation commutes with gauge rotations. The spatial multiplication factor commutes with J (each spatial plaquette crosses the cut zero or twice); the kinetic kernel is invariant under applying J to both endpoints. Thus \(Z_t=\operatorname{Tr}(JT^{L_0})\) on the gauge-invariant space with the same scalar convention as \(Z=\operatorname{Tr}(T^{L_0})\). The compact Wilson kinetic convolution is positive: the expansion of \(e^{\beta\operatorname{tr}(U)/2}\) in nonnegative powers of the fundamental character has nonnegative irreducible coefficients by tensor-product multiplicities. Sandwiching by positive spatial multiplication and restricting to the Gauss range preserves positivity. Since J is a self-adjoint involution, \(\operatorname{Tr}(JT^{L_0})\le\operatorname{Tr}(T^{L_0})\). Strict positivity of the twisted integral follows from its ordinary real Boltzmann weight. This changes neither the time coordinate used for the physical source nor the couplings of the original theory. For the same coordinate-plane vortex insertion, cf. [Tomboulis–Yaffe, §III.C](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf#page=20).

## 2. Weighted encoding and actual annealed bound

Set \(A=L_2L_3,\ N=L_0L_1\). Each projected column g of parallel dual faces has odd occupancy. Use the [previous injective sheet encoding](2026-12-19-wilson-forced-sheet-excess.md): the extra parallel/nonparallel counts \(e_\parallel,e_\perp\) permit at most \(N^{1+e_\parallel+e_\perp/2}\) choices for the labels of selected faces; selected faces are one per column. Define
\[
 S=\sum_g\min_{p\in g} b_p,\quad
 \lambda=\sqrt N\!\sum_{p\;\mathrm{nonparallel}} e^{-2b_p},\quad
 \mu=\tfrac12 N^2\sum_g\left(\sum_{p\in g}e^{-2b_p}\right)^2.
\]
Peel only the unavoidable cost \(e^{-2S}\) for the selected faces. With \(E=e_\parallel+e_\perp\), the unnormalized numerator by excess obeys
\[
 \sum_{d\in h} e^{-2\sum_{p\in d} b_p}t^E
 \ \preceq\ N e^{-2S}\exp(\lambda t+\mu t^2).
\]
Here the letter t in the generating series is a scalar indeterminate, distinct from the twist cochain. Each column selects an even count j of parallel extras. The weighted elementary symmetric coefficient is at most \(u_g^j/j!\) with \(u_g=N\sum_{p\in g}e^{-2b_p}\); \((2j)!\ge2^j j!\) gives its quadratic exponential bound. Distinct nonparallel extras are bounded by the corresponding linear exponential. Actual odd-total coefficients are zero on the even torus. No transverse spread factor is needed: the denominator in this *annealed* comparison is the unfrustrated \(K_0\), not a lower bound on the forced partition.

For any nonnegative projected-field factor W and measurable projected event B within the specified closed sector, the actual Wilson expectation therefore obeys
\[
 {\mathbb E}_{\rm W}[1_B W]
  \le {\mathbb E}_{t}[1_B W\, N e^{-2S+\lambda+\mu}].
\]
This holds before any assumption of typicality and uses the full original law on the left. More generally a positive polynomial weight in E with nonnegative coefficients is inserted by applying that polynomial in \(t\partial_t\) to the majorant at t=1. The unmarked probability follows with W=1. Neither inequality identifies h with a physical energy eigenspace.

## 3. Keep the source cost, including an absolute full-mark bound

For the actual original signed packet \(F=\sum_p a_p\beta(1-\operatorname{tr}U_p/2)\), put \(F_0=\sum_p a_p(\beta-b_p)\), \(D=2\sum_g\max_{p\in g}|a_p|b_p\) and \(d_*=2\max_p |a_p|b_p\). Pointwise \(|F-F_0|\le D+d_*E\), with no assumption of positivity, homogeneity or exchange of physical time axes. Thus
\[
 {\mathbb E}_{\rm W}[1_B|F|^2]
 \le {\mathbb E}_{t}\left[
 1_B\,N e^{-2S+\lambda+\mu}
 \left((|F_0|+D+d_*(\lambda+2\mu))^2+d_*^2(\lambda+4\mu)\right)\right].
\]
The same proof with only D in place of \(|F_0|+D\) bounds the center-dependent difference without using the rough absolute bound on \(F_0\). The unmarked estimate and Cauchy–Schwarz also control the centered two-packet contribution from this event in the original ensemble. Explicit physical normalization can be included in \(a_p\); the estimate does not rescale the readout to achieve smallness.

On the cubic \(L^4\) torus, take the event of that exact closed sector with \(b_p\ge b_*\ge(5/2+\epsilon)\log L\) on every face. Then \(S\ge b_*L^2,\ \lambda\le5L^5e^{-2b_*},\ \mu\le\frac12 L^{10}e^{-4b_*}\). The original probability is at most
\(L^2\exp[-2b_*L^2+O_\epsilon(L^{-2\epsilon})]\); it also defeats any polynomial absolute source-normalization cost in the preceding bound. The prior balanced-sheet conditional covariance is not contradicted: this is a bound on its weighting in the original measure, not on its value within the conditioned law. At uneven strengths the usable sufficient criterion is the explicit exponent \(2S-\lambda-\mu-\log N\).

## 4. Verification and scope

[Exact arithmetic fixture](verify-wilson-annealed-forced-sheet-2026-12-19.mjs) ran 150,629 checks of cochain coset complementation, weighted-even coefficient bounds, and trace domination in positive commuting transfer controls. The Wilson transfer argument and the earlier cubical encoding supply the all-volume proof; the fixture is not a numerical gauge-field simulation or external review.

This does **not** show that any specified all-strong window covers typical configurations along the physical trajectory. It does not control other winding classes, cube-defect configurations, the retained SO(3)-conditioned means, or Bohr weight below a frequency shell. In particular Maxwell and logarithmically softened gapless comparators are not excluded merely by removing a rare class of center sheets; hidden neutral weight, physical normalization, and the unchanged scalar inverse-5/2 remain separate obligations. The priority is now a bound paying the weak/defective configurations or the ordinary retained adjoint dynamics. Do not continue optimizing the already area-suppressed strong single sector in isolation.
