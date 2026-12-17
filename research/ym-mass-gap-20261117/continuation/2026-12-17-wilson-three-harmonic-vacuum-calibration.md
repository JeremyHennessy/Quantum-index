# Uniform-volume vacuum calibration of the original-period three harmonics in compact Wilson theory

December 17 UTC · Track A D1 · exact base `b68748ee27f4cf87e157574a79596c36185524b0`. Ordered-time compact SU(2) Wilson Hamiltonian, fixed spatial regulator, in the already gapped strong-electric phase only.

**Result.** For the entire homogeneous signed rest source in the original ensemble (including the physical near-degenerate excited pairs), let \(D_B=\int_{(0,\infty)} \phi_h(w)\mu_B(dw)\), where \(h=2\pi/B\) and \(\phi_h(w)=w/[(w^2+h^2)(w^2+4h^2)(w^2+9h^2)]\) is the exact [three-harmonic filter](2026-12-17-three-nonzero-harmonic-precision.md). Let \(I_0=\int w^{-5}\mu_0(dw)\) for the true finite-volume vacuum of the **same interacting transfer Hamiltonian**. Uniformly in the even tori of the previous estimates and sufficiently small (g>0), for (B\ge B_*),
```
|D_B - I_0|
 <= C g² B⁻² + C g² exp(-d_g B) + C g³ B⁶(1+B)⁶ exp(-d_g B)
d_g = 6(1 - C_0 g) > 0 .
```
In particular (I_0\le Cg^2) and the estimator is uniformly bounded as the sampling frequency tends to zero with the original period. This compares exact source spectra, not just occupation, local conditional variance or a few selected lines. The known regulator gap is an essential input. It is not a new gap argument or an estimate uniform in the weak physical spatial refinement.

## 1. Source, vacuum and unsubtracted common energies

Use (H=K-gW), (K=-\frac12\sum_e\Delta_e), and (M=V^{-1/2}\sum_x M_x), (M_x=2gW_x), from the [cooled first-moment theorem](2026-12-16-wilson-cooled-soft-source-fsum.md). The original gauge-invariant total signed homogeneous insertion has the same strictly positive-frequency measure as (M) because the difference is a diagonal multiple of (H) plus a scalar. This is specific to rest. We do not alter common high energies, source calibration, the physical Gauss trace or its partition function. The measures are commutator measures; for (w=E_j-E_i>0) their weight is ((p_i-p_j)|M_{ji}|^2). At zero temperature use the unique actual vacuum of the same finite box. The known gap and exact dressing use the strong-electric [product-phase theorem](https://arxiv.org/abs/math-ph/0412040) and [spectral flow](https://arxiv.org/abs/1102.0842) in the manner already established in [the Wilson dressing](2026-12-15-wilson-dressed-vacuum-cooling.md).

The full energy-weighted sum rule, both in the original Gibbs state and in the vacuum, is
```
2 integral w mu(dw) = <[M,[H,M]]> = <sum_e |nabla_e M|²> <= Cg² .
```
All magnetic terms commute as multiplication operators. On smooth functions the displayed double commutator with minus one-half the Laplacian is multiplication by the squared derivative. Each link derivative of M has at most a fixed number of face terms and norm at most Cg/sqrt(V); the number of links is O(V). The derivatives and multiplier commute with passage to the gauge-invariant test form (the summed squared gradient is gauge invariant). For each transfer eigenvector the first energy-form moment after multiplication is finite; the product rule bounds it by a finite-box constant times one plus its energy after subtracting a lower bound of H. Heat traces and energy-weighted heat traces are finite in a fixed box. This justifies the pair expansion before grouping or rearranging: the two directed terms with individual Gibbs weights have absolutely convergent energy-difference sums. On the vacuum support (w\ge\gamma>0), the same bound gives (I_0\le C\gamma^{-6}g^2).

## 2. The soft contribution is small at the original period

Choose a smooth real even χ between zero and one, equal to one for |w|≤η*/2 and supported in |w|≤η*, with η* positive and smaller than the established uniform vacuum gap. Since φ_h(w)≤w/(36h^6) for w≥0, the **complete** soft part satisfies
```
0 <= integral chi(w) phi_h(w) mu_B(dw)
   <= C g³ h⁻⁶ (1+B)⁶ exp(-d_g B).
```
This uses the already verified interacting first-moment bound on (0,η*], not an auxiliary kinetic transition frequency and not a uniform detailed-balance division by w. The corresponding vacuum term is zero. The three nonzero harmonics regularize the arbitrarily low strictly positive thermal lines at this B; they do not assert that the *unregularized finite-B inverse moment* is finite.

## 3. Local expectations pay the hard spectral comparison

Extend (f_h=(1-\chi)\phi_h) oddly on the real line. For 0<h≤1, these functions vanish on a fixed neighborhood of zero, and every fixed derivative is uniformly integrable: on the transition annulus the denominators stay away from zero, and outside it the kth derivative is O_k((1+|w|)^(-5-k)). Consequently the real sine-transform kernels representing (f_h) have uniformly bounded (L^1((1+|t|)^8dt)) norms by repeated integration by parts. For example, with (C_ρ(t)=\operatorname{Tr}\rho[\tau_t(M),M]), direct pairing gives (C_ρ(t)=-2i\int\sin(tw)\mu_ρ(dw)); hence the difference of the two hard responses is the integral of (C_B-C_0) against the same integrable kernel (with its fixed inversion constants). At each finite box the bounded (M) makes this pairing legitimate without a spectral truncation.

For clarity the required spatial estimate is
```
sum_y |(<[tau_t(M_x),M_y]>_B - <[tau_t(M_x),M_y]>_0)|
 <= C g² exp(-d_g B) (1+|t|)^8 .
```
It follows directly from the [original-frame linear local trace bound](2026-12-16-wilson-local-thermal-vacuum-trace-rate.md). Indeed let (R_0=\lceil C_1(1+|t|)\rceil), exceeding twice the stencil and interaction cone. Approximate the evolved (M_x) by the evolution restricted to the ball at (R_0), then telescope on dyadic radii (R_j=2^jR_0). The onsite unbounded Casimir does not propagate support in the interaction picture. The bounded face interaction gives exponential in (R_j-v|t|) truncation errors, with at worst a polynomial surface factor, so the first summand is O(g) and later ones are O_N(g R_{j-1}^{-N}) for any fixed N. The radius-(R_j) commutator vanishes unless the second stencil overlaps. There are at most (C(1+R_j)^3) such y, and its support is contained in a ball of radius (R_j+O(1)) around x. The local trace bound costs (C(1+R_j)^3\exp(-d_g B)) per commutator times its norm. Summation takes at most order (R_0^6), so the displayed power 8 is safe. The argument also holds when the torus fits within an approximating ball: the decomposition terminates and the same upper cardinality bounds apply. By the (1/V) normalization, this estimate is enough for the difference of the original normalized homogeneous commutators. The sine kernel costs no B polynomial on the hard band. Thus the hard difference at the **same** (h) is at most (Cg^2\exp(-d_g B)). No global thermal purity or spatial clustering at positive temperature is assumed.

Finally for (w\ge\gamma), (0\le w^{-5}-\phi_h(w)\le 14h^2w^{-7}) by (1-\prod(1+u_i)^{-1}\le\sum u_i). The vacuum first moment bounds this error by (C g^2 h^2) using the already known γ. Combining all terms proves the claimed estimate; (h\le1) was ensured by increasing the fixed (B_*).

## Controls and scope

- The [Maxwell exterior logarithm](2026-12-17-maxwell-exterior-three-harmonic-log.md) is not contradicted: it has neither the fixed vacuum-band exclusion nor a physical local thermal-to-vacuum debit at rate \(e^{-d_g B}\). A log-soft comparator and hidden low-energy states also invalidate transplanting those hypotheses to the continuum without proof.
- The result keeps all common hot levels in the spectral expansion and permits thermal lines arbitrarily near zero; the independent gapped array with arbitrarily small thermally occupied level splittings in the [first-moment note](2026-12-16-wilson-cooled-soft-source-fsum.md) remains a valid obstruction to the fixed-B unregularized moment.
- Only the sum of both exterior contributions is calibrated. No positivity or separate bound for the signed retained exterior term, no finite-time-mesh uniformity, no moving stress comparison, and no spatial-mesh-independent source normalization follows. In particular there is no inference from a perimeter-attenuated loop, absolute clipping, or a small-probability coherent event.
- The calculation shows which budgets must be replaced to use this mechanism on the physical path: genuine low-band dynamic suppression without the already-known gap, and a local comparison adequate for the bounded hard filter in the actual normalized source. Do not introduce a physical gap as a hypothesis while claiming to prove that gap.

[Arithmetic fixture](verify-wilson-three-harmonic-vacuum-calibration-2026-12-17.mjs): 5,400 exact soft/hard rational pairs and 180 signed finite-matrix first-sum checks, independent of the analytic localization audit. No external referee or novelty claim.
