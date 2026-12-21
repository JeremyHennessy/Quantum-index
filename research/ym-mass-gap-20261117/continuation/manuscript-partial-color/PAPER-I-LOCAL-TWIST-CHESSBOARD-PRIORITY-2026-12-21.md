# Paper I: an exact local-twist boundary for the classical chessboard comparison

December 21 UTC · Track B1 · additive attribution and nonimplication. No novelty certification or infrared conclusion.

## 1. Prior result and precise overlap

[Tomboulis and Yaffe, CMP 100 (1985), §II (2.4)–(2.7), §III (3.11)–(3.17)](https://scispace.com/pdf/finite-temperature-su-2-lattice-gauge-theory-530spmhqyk.pdf) already prove simultaneous spatial moment bounds for reflected site/bond observables involving full time-like columns in the actual interacting SU(2) Wilson theory. Their transfer representation takes the twist to the **end of the full period** as a site gauge rotation on **all** incident spatial link ends, gauges away the other temporal links, and bounds the kernel by a different positive block weight. One must credit the simultaneous geometric argument and the exact transfer/holonomy passage, not an isolated marginal estimate. The displayed comparison (3.13) to (3.16) works in the setting of their nonnegative event weights. Their high-temperature confinement result is not subsumed by our defect comparison.

Our [original kinetic midpoint](BUFFERED-MIDPOINT-QUADRATIC-DELETION-2026-12-03.md) uses a one-step physical partial-star color projector. The Dirichlet character sum below is classical Peter–Weyl calculus; the order of the L¹ norm is already in [Giulini–Travaglini, JFA 68 (1986), 106–116, compact-group theorem as summarized in its institutional abstract](https://boa.unimib.it/handle/10281/23275). For SU(2) the dimension is three and the number of positive roots is one, so both stated general orders are linear in the corresponding frequency scale. This pass did not obtain the complete 1986 article and does not claim priority for the explicit SU(2) coefficient either.

Question: can the positive-event route be used **as it stands** by treating the exact proper partial-star midpoint as an average of honest local twists? There is a precise yes at cutoff zero and no for every nonzero finite cutoff, already in the actual physical Hilbert space.

## 2. Exact original-step twist, including the positive exceptional cutoff

Use the frozen paper notation, at fixed finite regulator and β>0: physical projector Π, central link kinetic convolution C, spatial multiplication M, R=C^(1/2)ΠM. At star v rotate only the prescribed outgoing-oriented proper subset by g_v, writing the unitary ρ_v(g_v). For an incoming link this is right multiplication by the inverse in its original orientation. The stars have the frozen geometry and commute across v. Each ρ_v commutes with C since the central one-link convolution is bi-invariant under translations in the sense of commuting with both left and right regular actions. Individual ρ_v need not preserve the physical subspace. The joint central average does.

With d_n=n+1 and normalized Haar dg, put w_J(g)=Σ_{n=0}^J d_n χ_n(g), P_J=∏_v P_{v,≤J}. Schur orthogonality gives
```
P_J = ∫ ∏_v w_J(g_v) ρ(g) dg,       ρ(g)=∏_v ρ_v(g_v),
R*P_J R = ∫ ∏_v w_J(g_v) M Π C ρ(g) Π M dg .
```
The latter identity commutes the two actual half-amplitudes through the twists to C without claiming C^(1/2) has a positive kernel. The integrand is a nonnegative coordinate kernel: C has the actual Wilson kinetic density, ρ is a link-variable relabeling, Π is positive Haar averaging and M is positive multiplication. There is no new time step. Signed exterior words off this step may be kept in the trace where the manuscript's original trace allocations make them admissible; no positivity of the word is asserted. At J=0, w_0=1, so this **defect** really is an average of positive twisted kernels. This alone does not confer Tomboulis–Yaffe reflection compatibility, the manuscript's quantitative Schatten debit, or positivity of the complementary deletion.

## 3. Physical witnesses force the full signed central law

Let μ be any finite measure (even correlated across marked stars, noncentral and signed), replacing the product twist measure on the same local group variables. Suppose it gives the exact same sandwiched defect on the physical space. Finite-volume M is positive and bounded below, and C on that space is injective with dense range (strictly positive Wilson character coefficients for β>0). Thus R restricted to physical vectors has dense range there; equality of the two sandwiches implies equality of the midpoint matrix elements on physical vectors.

At each marked star take the crossing plaquette p_v from Theorem 2: it contains just one selected link of v, is disjoint in links from the other witness faces, and touches no selected link of another star. The normalized gauge-invariant vectors F_n=∏_v χ_(n_v)(U_pv) are genuine physical tests, with n_v any nonnegative integers. Because only one link in each face is transformed, ordinary Haar integration of its holonomy and Schur orthogonality give
```
<F_n,ρ(g) F_n> = ∏_v χ_(n_v)(g_v)/d_(n_v),
<F_n,P_J F_n>  = ∏_v 1_{n_v≤J}.
```
An inverse or conjugate in the trace for another orientation has the same SU(2) character. This uses disjoint edges, not independence under the Wilson Gibbs law; the inner product is product Haar. In particular the constant test forces μ to have total mass one. For a positive μ and J≥1, choosing n_v=1 and all other n=0 gives expectation one of tr_fund(g_v)/2≤1. This forces g_v=I almost surely at every v. Taking n_v=J+1 then contradicts the required zero.

In fact the centralization of μ by **independent** Haar conjugations at the vertices is uniquely fixed: products of central characters span a dense algebra of continuous joint class functions; the required moments agree with the product density above. Centralization cannot increase total variation. Therefore the minimum raw twist measure variation, even allowing correlations or noncentral measures, is exactly (∫|w_J|dg)^m; the product signed measure attains it. This addresses the physical sandwich, not merely formal Fourier modes of an unprojected single-link space.

## 4. Size of the raw absolute-value overhead

Let n=J+1 and θ∈[0,π] the SU(2) class angle. Haar density is (2/π)sin²θ and χ_(k−1)=sin(kθ)/sinθ. A differentiated finite geometric sum gives
```
sin²θ · w_J(θ) = −n cos(θ/2) cos((n+1/2)θ) + ½ cot(θ/2) sin(nθ).
```
The L¹ integral of the second term is O(1+log n) by splitting at θ=1/n and using |sin(nθ)|≤min(1,nθ). The mean of |cos| is 2/π; its centered periodic primitive is bounded, so integration by parts against cos(θ/2) controls its rapidly oscillating averaging error by O(1/n). Since ∫_0^π cos(θ/2)dθ=2, we obtain
```
∫|w_J| dg = (8/π²)(J+1) + O(1+log(J+1)).
```
On the cutoff path J+1 comparable to γ√β this raw norm grows with β per marked vertex. This is a statement about unweighted Haar twist variation; it gives **no lower bound** on the Wilson-weighted absolute numerator or on the actual signed defect. Reweighted or cancellation-sensitive positive estimates are not excluded. The formula and signed moments were separately checked with 5872 assertions in the [fixture](verify-paper-i-local-twist-priority-2026-12-21.mjs); those checks are not the proof.

**Priority classification:** prior chessboard moments and full-period transfer twists are substantive and must be credited. The exact original-step partial-color integration uses established harmonic analysis; the physical comparison identifies why the prior positive-event argument does not supply the manuscript's original-clock moving-cutoff defect, even including the complete Gauss projection. Neither implies the other's quantitative results. Readiness remains B; the unresolved novelty question is still the genuine Wilson-weighted kinetic-midpoint bound. No conclusion about Maxwell, hidden low-energy states, the inverse moment, or a physical mass gap.
