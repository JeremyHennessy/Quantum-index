# Finite rare magnetic excision in the native Wilson relative-clock window

December 11, 2026 UTC · Track A D1/C · base 2bfac341baa51a7dd0b1074d73b4a3fc97659cec.

**Result.** For a genuine gauge-invariant rare event of the original periodic Wilson slice, a repeated nonnegative penalty may be sent all the way to a hard exclusion, with explicit error in the original physically normalized signed source window. The estimate compares the full surviving transfer, not a deletion restricted to a reducing spectral projection. The source and the partition both change and are charged. A two-sided guarded resolvent argument costs one inverse window width, not two, and uses only a moment of the varied slice under the **current** law. For compatible logarithmic-coupling Wilson pages a translation-invariant rough-patch exclusion of any prescribed polynomial rarity meets this bound at fixed physical geometry. The comparison does not pay typical neutral magnetic changes, alter the original measure as an assumption, or imply decay inside the retained sector.

## 1. Actual finite variation of a normalized frequency test

Use the [exact Wilson site construction](https://bib-pubdb1.desy.de/record/396349), the same finite gauge-invariant site Hilbert space, even original period N=2m, and the same physical clock interval h. Use the full signed source core B_s of c genuine consecutive steps, including its complete native stencil and coefficients. Assume actual blank lengths ell,r>0 with ell+c+r=m and N≥4c. For a one-parameter real bounded gauge-invariant multiplication W, use
\[
 T_s=e^{sW/2}T_0e^{sW/2},\quad Z_s=\operatorname{Tr}T_s^N,
 \quad z_s=T_s^\ell B_s T_s^r/\sqrt{Z_s}.
\]
Real heat powers used below allocate trace norms only; the original marked path and its actual integer blank powers are not moved. The [exact magnetic derivative](2026-12-11-native-wilson-magnetic-clock-derivative.md) applies on the full physical support. Write Q_s for the bounded relative clock, w for the difference of the two logarithms of T_s^h, and F_t for the entrywise multiplier f_t(w)=e^{tw}/(1+e^w). Set
\[
 \phi_{\delta,\xi}(q)=\frac{\delta^2}{(q-\xi)^2+\delta^2},
 \qquad H_s=\langle z_s,\phi_{\delta,\xi}(Q_s)z_s\rangle .
\]
This is an original-period forward-window majorant in a fixed marked spatial-momentum channel, for a real frequency center xi. To preserve that channel require W to be translation-invariant and use the matching (possibly complex) Fourier mark; the signed ideal bounds include adjoints. At a fixed nonzero physical momentum one can set xi to the corresponding positive cone center as in the [relative-clock comparison](2026-12-11-wilson-relative-clock-intertwining.md). This note does not sum over a growing number of momentum channels or treat zero Bohr weight as positive-frequency weight. The Lorentzian is a nonnegative test with tail, not a sharp projector. On |q−xi|≤delta it is at least 1/2. A reference with collar estimate C(rho+u) for |q−xi|≤u and bounded total mass gives H_ref≤C'(rho+delta) by summing dyadic tails against 2^(−2k). This assertion needs the actual collar of the **same** reference mark.

Choose 0<gamma≤min(2ell,2r,N/2), kappa=gamma/N, p=1/kappa, q=N/(m−gamma/2), so 2/q+1/p=1. Denote by G_s the genuinely signed conditional mean of the core mark in the s law given its own two core endpoints, and let S_s=||G_s||_4 there. The exact s-dependent centered score W−b_s has D_s=||W−b_s||_(L^p(mu_s)), with mu_s the original-length s-law one-slice marginal and b_s any scalar. For any differentiable native z_s path at fixed regulator,
\[
 \boxed{\quad
 |H_s'|\le 2\|z_s\|_2\|z'_s\|_2+
       C_\kappa\frac{h}{\delta}\,S_s^2 D_s ,
 \qquad C_\kappa=4[\,2(1+\sqrt2\pi)\,]^{4\kappa} .\quad}       \tag{1}
\]
The first term is not assumed zero; it contains the actual changing signed core and denominator. The proof acts on each model's **own** normalized vector and spectrum, which is important: the previous clock tangent bound could not simply be applied to a reference vector rotated in an unrelated heat law.

**Proof of (1).** Put R_s=(Q_s−xi−i delta)^−1. The derivative of the nonnegative test is −delta Im of the quadratic form in R_s Q'_s R_s. This is the usual bounded-operator resolvent identity (compare [Peller, §1.5](https://arxiv.org/abs/1509.02803)); strong differentiability with the uniform bound at fixed h suffices. In the physical transfer eigenbasis the scalar resolvent multiplier is
\[
 g(w)=[\tanh(w/2)-\xi-i\delta]^{-1}.
\]
Its supremum is ≤1/delta. Its total variation along the real w line is ≤∫_(−1)^1 dv/[(v−xi)^2+delta^2]≤pi/delta. Writing it as its left limit plus the integral of half-plane cutoff multipliers therefore gives its S4 operator norm ≤(1+sqrt(2)pi)/delta by the [triangular projection estimate](2026-12-11-native-wilson-original-period-magnetic-moments.md#2-filter-lemma-and-actual-physical-time-allocations). The same estimate holds with opposite imaginary sign. Multiplying by f_t, which costs at most 2 on S4 and at most 1 on S2, and interpolating, gives an S_q bound delta^−1 [2(1+sqrt(2)pi)]^(2 kappa) for either F_t R_s or F_t R_s^*. This is independent of the center, the volume and the least heat eigenvalue. No inverse heat or f-dependent period is introduced.

In a derivative row of Q'_s, move the outer F to the left test vector in the quadratic form and keep the inner F on the right. Call the resulting two rotated packets A,B. For the term Tr(A* (W−b_s) B), pull gamma/2 of exact left guard out of each packet; the multipliers commute with left T_s powers. The middle factor becomes T_s^(gamma/2)(W−b_s)T_s^(gamma/2). For the term Tr(A* B (W−b_s)), pull the same time out of both right guards and cycle the trace. The two remaining packets have heat length m−gamma/2 each and cost the indicated S_q multiplier bound times S_s Z_s^(1/q), before their common normalization. This is the [guarded signed trace-ideal bound](manuscript-partial-color/ENDPOINT-LP-SIGNED-PERIOD-PRIORITY-2026-12-11.md), with adjacent powers at most four under N≥4c. The genuine slice factor costs Z_s^(1/p) D_s by the one-slice version of that bound. Hölder cancels the **same** Z_s, for both sides; the prime row weights sum to h. The two commutator terms and the 2 in the derivative yield 4h. The two resolvents cost delta^−2, but the positive Lorentzian supplies a factor delta. The remaining differentiated vector terms use 0≤phi≤1. These steps do not turn the signed response into an unmarked positive source. The source is already physically scaled before taking any ideal norm.

## 2. Pay the full rare source and partition up to a hard constraint

Let E be an invariant slice event, epsilon=mu_0(E), and take W=−1_E. Write u=1−N epsilon and require u>0. Let M be the **same signed full path mark** throughout the variation in the original core (same physical coefficients, no retuning). Let M_j=||M||_(L^j(P_0)), P_0 the original periodic law. A half-arc contains m steps and m+1 slice positions; let K be its visit count with half weight at both endpoints, and A={K>0}. Thus 1/2≤K≤m on A. Define L=||M 1_A||_(L^2(P_0)). Exact full-period tilting gives
\[
  Z_s/Z_0\ge P_0(\text{no period visit})\ge u,\quad
  \mu_s(E)\le \epsilon e^{-s}/u,\quad S_s\le u^{-1/4}M_4 .
\]
The middle inequality charges at least one full count on the marked slice, not just a half count; no independence across temporal or spatial slices is assumed. The actual half-path conditional has the same two endpoints on both sides of the positive time cut. In its unchanged coordinate representation,
\[
 z_s(x,y)=\sqrt{Z_0/Z_s}\sqrt{p_0(x,y)}\,
      E_0[M e^{-sK}\mid x,y],
 \qquad p_0(x,y)=T_0^m(x,y)^2/Z_0 .                         \tag{2}
\]
The underlying temporally marked core can include integrated internal variables; the penalty is on the actual slice variables. The bridge product follows by cutting the original even period in equal halves. Each interior penalty is full and the cut endpoints receive half. In particular ||z_s||_2≤u^−1/2 M_2 by conditional Jensen.

The conditional numerator in (2) has integral derivative norm at most
\[
 \int_0^\infty\|M K e^{-sK}\|_2\,ds
 \le c_m L,\qquad c_m=1+e^{-1}+\tfrac12\sqrt{\log(2m)} .
\]
On [0,1/m] spend K≤m; on [2,infinity) use K e^{-sK}≤(1/2)e^{-s/2}. In between apply Cauchy–Schwarz against ds/s and the exact square integral ∫_0^∞ s K² e^(−2sK)ds=1/4 for K>0, zero for K=0. Meanwhile the increasing normalization √(Z_0/Z_s) has total derivative at most u^−1/2−1. Hence
\[
 \int_0^\infty\|z'_s\|_2ds\le
     (u^{-1/2}-1)M_2+u^{-1/2}c_m L=:J .
\]
This uses the actual source-weighted visit cost; an unweighted total-variation estimate has not been substituted. If the physical mark also changes with s, (2) has M_s instead and additional source-derivative and visit costs are required. For the fixed mark one can separately use L≤M_4[(m+1)\epsilon]^(1/4), without inferring any uniform physical M_4 from it.

Both costs are integrable up to infinite penalty strength. In (1) use b_s=0, D_s≤(\epsilon/u)^kappa e^(−kappa s). For every 0≤s≤∞,
\[
 \boxed{\quad
 |H_s-H_0|\le 2u^{-1/2} M_2 J+
    \frac{C_\kappa h}{\kappa\delta}\,u^{-1/2}M_4^2
                            (\epsilon/u)^\kappa .\quad}    \tag{3}
\]
For a finite endpoint the last term may be multiplied by 1−e^(−kappa s). This is not a bound on the absolute low-frequency weight of the distorted model. For s=∞ the retained transfer is P T_0 P, P=1_(E^c), restricted to the retained physical support, with every slice avoidance built into its own genuine marked path and partition. It is strictly positive on that support because T_0 is injective. The heat operators converge in norm, the retained vector converges by (2), and bounded clock functions converge strongly **on that retained vector**: cut out X+Y<eta, use continuous joint calculus for the cutoff, then let eta→0 using injectivity of the retained transfer. No clock on the doubly discarded null space is needed. Although it is a positive model on the same geometrical page, its action includes a hard slice restriction; it is **not** the original Wilson law. This is a controlled comparison with the original law, not a claim that every excluded state was physically heavy. Unlike [rare whole-flux deletion](2026-12-09-native-rare-flux-trace-deletion.md), P generally does not reduce the original transfer or signed mark.

## 3. Actual rough Wilson fields and scope of the gain

In the compatible finite periodic isotropic SU(2) pages of the [joint Wilson plaquette moment bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md), choose a fixed translated spatial patch containing k distinct plaquettes. For fixed v>0 let E be the existence, on the slice, of a patch with total price at least kv, where h_p=1−Re U_p and v<2. Gauge invariance is literal; union over translations makes E translation-invariant, retaining the stated momentum label. The established same-period moment bound and a union over O(L_space^3) translates give
\[
 \epsilon \le C L_{\rm space}^3
     \exp[-\delta_0 \beta kv+C'\delta_0 k(1+\log(2+\beta)/N)].
\]
At fixed positive physical volume and period, beta≥b log(1/a) and N,L_space=O(1/a), the exponent can be made any specified polynomial by choosing a sufficiently large **fixed** k before refinement. Fix positive physical blank fractions and any fixed polynomial envelopes of the literal source moments, and allow delta to be a fixed power of a or larger. Choosing k for those powers makes (3) arbitrarily mesh-small with the specified polynomial target. The price is excluding collective patches with a fixed nonthermal average plaquette cost, not removing typical roughness, or clipping every individually moderately large curl. No uniformity is claimed in a subsequent volume or period limit if kappa degenerates. This is a genuine physical-scale finite comparison for that exceptional class, separate from a Gaussian or local planar exponent.

**Adversarial controls.** Near a positive-frequency window boundary, a fixed strictly positive two-state transfer with a changing nondegenerate labelled frequency has a Lorentzian derivative of order 1/delta; a mathematically uniform bound in delta cannot omit that cost without more source suppression. Independent thermal spectators cancel exactly in H_s because they contribute the same left and right heat and the spectator partition absorbs their square; the separate crude source-length bound need not reflect that cancellation. Thermal Maxwell, log-soft gapless spectra, hidden light states in the surviving sector and coherent regular magnetic curvature are consistent with (3): the estimate controls the disturbance when a rare event is removed, not the unrestricted stress. The visit-weighted L explicitly prevents treating low raw occurrence as proof of low relative error for an unbounded physical mark. Wilson-loop perimeter attenuation, magnetic sign cancellations, and correlated retained exterior means are not controlled by this comparison.

**Decision.** The finite normalized same-period rare path (including the hard limit) is paid at fixed geometry; no repeat of its isolated tangent endpoint is needed. For the typical sector, the two actual new costs in (1) are the regular cut score under the original signed source and the registered source derivative at physical scale. General bounded D_s only gives an O(h/delta) debit, and a rare count cannot be borrowed for a typical perturbation. Next pivot from rare penalties to the native complete-source paired cut law: test whether its marginalizing score has a genuinely small **signed** covariance against both retained ends, with the complete source kept and the direct regular magnetic commutator paid. If that relies only on local conditional contraction, retain the ambient exterior obstruction rather than recycling the rare argument. No inverse-5/2 moment, null exclusion, common gap, continuum existence, originality claim, or manuscript readiness change.

**Verification.** [Independent finite-matrix calculation](verify-native-finite-magnetic-rare-matching.mjs): 432 complete derivative cases comparing a separately differentiated kernel and finite differences, 1,728 guarded moment checks, 72 full finite rare-path comparisons, 72 hard-complement checks, 432 independent spectator controls, and four inverse-width sharpness checks. These numerical controls do not substitute for the analytic compact Wilson estimates or constitute a separate referee.