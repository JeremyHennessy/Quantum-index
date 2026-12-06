# A static spatial retuning cannot cancel both localized thermal channels

December 6, 2026 UTC · Track A D1 · base `d35322c5bf63f35edbe8b151e86d6010a05190c6`. The [localized compact Wilson control](2026-12-06-wilson-localized-signed-positive-soft-obstruction.md) lost four powers when the same profile localized both marks. Can choosing a separate static spatial counterterm restore them? No on this **original thermal period**: pair creation and exchange have opposite temporal signs but the same spatial subtraction sign. For any fixed nonzero smooth real interior temporal profile, a suitable pair of positive soft bands has total weight at least c b^−4, uniformly over bounded spatial retunings. This is a restricted no-go result, not a statement about the complete native stress trace or other types of counterterms.

## 1. Exact compact family being tested

On the preceding b×b fully magnetized equal-β Wilson patch take b≤(log β)^(1/3) and even N/b→P∈(0,∞). In the exact marked temporal step D_f weight each raw temporal plaquette by f at the position of its spatial-link midpoint. Here f∈C_c^∞((0,1)²) is fixed, real and nonzero. Independently choose any real face weights h_b with uniformly bounded sup norm and let F_h be their instantaneous magnetic mark. Test
```text
Q_(f,h) = [ D_f−(F_h A+A F_h)/2 ]/(bΛ).
```
A is the actual physical transfer with top Λ. The two balanced marked steps retain N−2 unmarked steps and the full denominator Tr((A/Λ)^N). Use nonnegative smooth g supported away from zero in b times the positive energy difference. This allows arbitrary signed/reweighted bounded spatial localization; h_b need not converge or be sampled from f. No time-dependent or unequal endpoint counterterm is included.

## 2. Opposite temporal signs on two transitions with the same spatial matrix element

For distinct Gaussian face modes m,n with ω_n>ω_m, denote as before C=BBᵀ, its eigenvectors ψ_m, κ_m and r_m=exp(−ω_m). Write J for the weighted link-gradient element `<Bᵀψ_m,W_f Bᵀψ_n>/sqrt(κ_mκ_n)` and S for `<ψ_m,H_h ψ_n>`. In the exact Gaussian limit of the original compact packet the weighted temporal quadratic comes from the projected kinetic increment: its conditional coefficient is C^−1 B W_f Bᵀ C^−1, with only a scalar contact term besides it. The scalar times T is diagonal. Let v_m=√[κ_m/(κ_m+4)] and let q be the transfer eigenvalue ratio of the final occupation state to the initial. The endpoint average contributes `−(1+q)S/2` after removing the initial transfer eigenvalue and the common factor √(v_mv_n)/b. The temporal contribution comes from the changes of the two quadratures. If they raise, the respective ratios are (1−r)/√κ=√r; if they lower, (1−1/r)/√κ=−1/√r. The two distinct-mode terms in the symmetric quadratic remove its factor of 1/2. Thus the two reduced coefficients are
```text
Create one in m and one in n:
   U = sqrt(r_m r_n) J − (1+r_m r_n) S/2.
Exchange one quantum from m to n:
   V = −sqrt(r_n/r_m) J − (1+r_n/r_m) S/2.
```
The ladder identities can use the [Hermite oscillator representation](https://dlmf.nist.gov/18.18.E28). Neither transition needs a charged state. In the actual simultaneous global color singlet space, write normalized `|mn>=(Σ_c a_m,c† a_n,c†)|0>/sqrt(3)` and `|mm>=(Σ_c a_m,c†²)|0>/sqrt(6)`. The first transition from vacuum to |mn> has ladder factor √3. The exchange from |mm> to |mn> has √2, since the lowering removes either of the two m quanta. Both are exact finite-sector state computations. Exact coincidences among multi-oscillator energies are harmless: the packet is an invariant sum of squared spectral blocks, so a chosen occupation-resolved pair gives a lower bound.

The weights on the two selected pairs, after removing their squared reduced amplitudes and the common v_mv_n/b², are
```text
3 (r_m r_n)^((N−2)/2) / Z
and
2 r_m^(2N) (r_n/r_m)^((N−2)/2) / Z
```
respectively, with Z the original Gaussian singlet partition. For the exchange the initial eigenvalue is r_m², and squaring the marked-step factor is what changes the initial exponent to N. On N/b→P both weights stay bounded below for fixed modes (after multiplying by tests positive at the respective limiting frequencies). The partition is uniformly bounded by the unprojected single-mode product, as established in the [original-period calculation](2026-12-06-wilson-planar-original-period-signed-soft-weight.md). This lower bound on the exchange is a genuine thermal feature; it is not uniform as P→∞.

Write U=aJ−cS, V=−dJ−eS with a,c,d,e>0, all tending to 1. For every real S,
```text
U²+V² ≥ J²(a e+d c)²/(c²+e²).
```
This follows by taking the scalar product of (U,V) with (e,−c), which kills S exactly. In the Gaussian calculation the same argument even allows an arbitrary nonlocal static spatial quadratic matrix on the face modes, because both transitions use the same symmetric entry S. This stronger freedom is not asserted for the original compact chart, which was controlled only for bounded local face weights.

## 3. Any nonzero smooth interior temporal profile has an unequal-mode coefficient

At fixed m,n put α_m=π²(p_m²+q_m²). Scaled discrete gradients give
```text
J → J_∞ = ∫ f ∇ψ_m·∇ψ_n / sqrt(α_m α_n)
```
for the corresponding normalized Dirichlet sine modes on (0,1)². For a nonnegative bump near the center, for example use m=(2,1), n=(4,1); their horizontal gradients at the center are opposite and nonzero, so J_∞≠0. More generally suppose all coefficients at unequal eigenvalues vanished. Let L_f u=−div(f ∇u). By integration by parts its matrix coefficient in the sine basis is the numerator of J_∞. Then L_f maps each sine mode into the eigenspace of its own Dirichlet eigenvalue, a finite-dimensional space of real analytic functions. But L_fψ has compact interior support, so that analytic function must vanish. It follows that L_f kills all sine modes. Finite sine sums approximate each compactly supported smooth test in C² (rapid Fourier decay from its smooth odd periodic extension), so L_f annihilates compactly supported smooth functions. Testing at a point with arbitrary Laplacian and zero gradient gives f=0 there. Thus for nonzero f at least one pair has unequal eigenvalues and J_∞≠0.

Choose tests g_+,g_- supported in positive neighborhoods of √α_m+√α_n and √α_n−√α_m, respectively, positive at those values. They can have disjoint supports. Since v_m v_n/b² has order b^−4, the selected witnesses and the exact two-by-two inequality give a lower bound c_{f,P,g} b^−4 on the combined same-period **Gaussian** positive weight, uniformly in S and hence in h_b. The **actual compact** marked kernels have the same weighted pointwise/HS comparison as the localized test: sup-bounded h_b preserves the cap error uniformly and no derivatives of h_b are used. The previous original-period Fourier-HS transfer pays o(b^−4), so the lower bound persists in the actual compact packet. Its total weight also has the O(b^−4) upper bound of the localized test, using bounded f and h_b individually in the raising/exchange norm estimates. This is therefore a sharp obstruction in the stated family, not a failed approximation.

The result rules out the use of a single static scalar spatial retuning to repair the localized temporal mark simultaneously in these two thermal channels. It leaves open energy-dependent, time-dependent or other source operators, and does not identify any pared-down source with the complete physically normalized four-dimensional stress trace. The planar chart remains mesoscopic under the intended logarithmic coupling; it does not pay the inverse-5/2 moment. Since the two adjacent attempts test the same matched-source mechanism and both hit a localized obstruction, the next D1 test should change mechanism rather than refine the scalar subtraction.

Separate internal review checked the signs, ladder factors, genuine thermal weights, the spatial commutation test, and the actual compact scope. [Exact fixture](verify-wilson-localized-retuning-two-channel-obstruction.mjs) checks 22,680 rational two-channel completions of the square and the singlet exchange factor.
