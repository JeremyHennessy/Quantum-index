# The physical four-frequency test pays sparse-column conditional innovations at native spatial-smear scale

December 4, 2026 UTC. Track A / D1. Base `1ad6392e8a4663fb8ff1698ada29c355454aeaf3`. This is a partial original-law response upper bound, not another proposed spectral representation. Combine the [four-frequency physical certificate](2026-12-04-native-four-frequency-inverse-seven-certificate.md), the [original-law single-column thermal screening](2026-12-04-full-strength-wilson-temporal-score-innovation.md), and the [fixed native scalar section](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md). We extend the exchange identity to arbitrary marks of a finite or growing temporal block of an isolated column, and exploit the time-domain cancellations of the actual four-frequency functional. Under explicitly qualified spatial-smearing and running-normalization budgets the **entire conditional-covariance contribution for a deterministic positive-density packing of separated columns tends to zero**. The ambient covariance of the conditional means is not bounded. The elementary Chebyshev/divided-difference and two-copy tools are classical; no novelty or independent mathematical review claim.

## 1. Actual periodic signed response and its short-distance coefficients

Use the exact setting of the four-frequency report: original positive Wilson transfer, genuine padded source blocks of h integer lattice steps, original period N=Mh with M>=9, lattice spacing a, physical block duration b=ah. Keep the original complete real signed block mark F_j and its actual temporal reflection F_j^ref translated to block j. They may contain temporal links. Both are integrated against the original action; no change in the temporal coupling, source coefficients or partition function is made. Require that their full stencils fit in the actual padded blocks. Write

    q_l=2(1-cos(2 pi l/M)), l=1,2,3,4,
    D_m=-sum_l cos(2 pi l m/M)/prod_(k!=l)(q_l-q_k),
    I=b^7 sum_(m=0)^(M-1) D_m Cov_W(F_0,F_m^ref).

The first four nodes are distinct for M>=9. This I is exactly the preceding nonnegative original-period spectral certificate, not an independent-mode approximation. The original covariance at m=0 is a true same-block mixed observable. The cosine factors arise from its genuine modulated susceptibility definition, so no extra 1/M factor multiplies the displayed time sum. The sum of all D_m is zero and D_m=D_(M-m).

There is a useful additional cancellation: D_m=0 for m=0,1,2 and their periodic reflections. For n=min(m,M-m), the values in its numerator are the degree-n polynomial T_n(1-q/2) evaluated at the four q nodes. The third divided difference vanishes for degree below three. For all n>=3,

    |D_m| <= n²(n²-1)(n²-4)/720 <= n^6/720.       (1)

Proof: the usual real divided-difference mean-value theorem bounds the absolute third divided difference by the maximum absolute third derivative divided by 3!. Three derivatives with respect to q cost 1/8 in T_n(1-q/2). For x in [-1,1], |T_n'''(x)|<=T_n'''(1). One elementary proof uses T_n'=n U_(n-1) and U_k(cos theta)=sum_(j=0)^k cos((k-2j)theta); the derivative of each T polynomial has nonnegative coefficients in the T basis, so the same holds after three derivatives. Each T polynomial is bounded in absolute value by its value one at x=1. The Chebyshev differential equation (1-x²)T_n''-xT_n'+n²T_n=0, successively evaluated and differentiated at x=1, gives T_n'(1)=n², T_n''(1)=n²(n²-1)/3, T_n'''(1)=n²(n²-1)(n²-4)/15. This proves (1), including coalescing node limits. In particular D_3=1/2 when n=3. Thus a time-local error need not pay the crude period-to-the-sixth divided-difference condition number. It is the *combined actual response*, not four independently noisy estimates, to which (1) applies.

## 2. Conditional product geometry for fixed native stencils

Use the nonaliasing original periodic Wilson law and the exact compatible marked-action hypotheses of the single-column report (beta>=1, with its uniform bound on log(2+beta)/N). Fix one spatial link orientation mu and choose a deterministic set of complete temporal columns, separated in the cyclic spatial graph beyond both the plaquette and source spatial-stencil interaction diameters. A bounded-degree conflict graph admits a greedy independent set of positive density in that orientation on sufficiently large spatial tori; no divisibility by a packing period is needed. Every original plaquette intersects at most one selected column and every translate of each fixed source stencil, including its temporal reflection, uses links from at most one selected column. The original action on the active links is a product of actual one-dimensional periodic conditional Wilson laws given E, the complement of all selected links. Temporal connector links are retained. There are four spatial one-body plaquettes at each active time and one genuine temporal pair bond to the next time, including the wrap. Fix a spatial incident reference face for each active link; the other links of that face are retained and the reference faces on each time column are distinct across time.

For the estimate, allow one or any fixed finite family of real, gauge-invariant C² functions Psi of fixed contractible local stencils. The time width of each individual stencil is bounded in lattice units, but the full smeared block can have any h for which its placement is qualified. Write a block mark as a deterministic linear combination of translated stencils with coefficient A common to the whole source, plus an arbitrary constant. Use the same convention for its reflection. Let c_(x,t) be the signed stencil coefficients (include a finite species index if necessary), and define u_x=sum_t |c_(x,t)| (sum also over species). Let v_x denote the corresponding absolute temporal weight for the reflected mark. The reflected source may be different from the original mark; the support and local moment assumptions apply to their union. A finite number of different common multipliers can instead be absorbed into these weights.

The fixed-stencil local moment estimate is

    ||Psi-Psi(flat)||_(L^4(W)) <= C/beta.           (2)

Indeed, in the fixed filled contractible padded box, use a tree gauge. Every remaining link is bounded in chord distance from identity by a fixed multiple of the largest chord among the finitely many original faces filling its tree loop (finite plaquette word decomposition, using bi-invariant chord distance). Simultaneous conjugation kills the first derivative of a scalar gauge-invariant function at identity because there is no invariant linear functional on the adjoint color. Taylor's estimate near the identity bounds the difference by a constant times the square of the largest padded-face chord. Away from that neighborhood compactness and boundedness of the fixed function give the same bound after enlarging the constant. The actual uniform marked moments give (2), since a squared chord is twice the original plaquette deficit. This uses the fixed smooth section and the original marked law, not the smooth-field physical-limit symbol approximation. The bound is uniform in time translation and in the original surrounding volume on those pages. A replica completed with the common retained exterior still has exactly the original law and hence the same bound.

Conditional on E, each translated stencil is either an exterior-only function or depends on only one selected column. Write F_0=F_ext(E)+sum_i F_i(X_i,E), with the analogous decomposition of F_m^ref. Subtracting the individual flat constants does not affect covariance. If w_i is the sum of the absolute stencil coefficients assigned to column i in the first block, and z_i in the reflected block, then the conditional product eliminates cross-column covariances *exactly*. Each column can occur in at most K spatial translates of the union stencil, with K fixed independent of h, beta and volume, and each translate is assigned to at most one column. Hence

    sum_i w_i² <= K sum_x u_x²,
    sum_i z_i² <= K sum_x v_x²,
    sum_i w_i z_i <= K ||u||_ell² ||v||_ell².      (3)

These bounds use the absolute temporal coefficient mass rather than a number of time pairs. They hold for signed coefficients, including cancellations inside each local stencil. They do not assert that all source marks meet a selected column or that the other marks are small.

## 3. Multi-time exchange in the actual conditional column law

On a selected periodic column draw two copies X_i,Y_i independently given the actual E. Use precisely the positive swap-bond expansion of the single-column report, with the same fixed spatial reference targets on both copies. Its original-law averaged connection bound is

    Pr(t connects to s) <= 4 exp(-c d_N(t,s))

for distinct times, with c>0 independent of h, beta, N and surrounding volume on the admitted pages. This earlier estimate uses the two original Wilson replica marginals and their actual marked-face moment bounds. We do not replace E by a product law.

For arbitrary two column functions f,g supported on time sets S,T respectively (they may depend on all retained variables), the exact identity with the event A that some active component meets both sets is

    Cov(f,g|E)
       = (1/2) E[(f(X)-f(Y))(g(X)-g(Y)) 1_A | E].       (4)

Indeed on the complement of A swap simultaneously every connected component touching S. This preserves the augmented two-copy density, exchanges every first-mark variable, and leaves every second-mark variable unchanged. The product changes sign, proving exact cancellation on that event. This argument requires no single-time or linearity restriction on f,g.

For block separation n=min(m,M-m)>=3, all selected times in the two blocks lie in their translated inclusive intervals of length h steps. Their cyclic distance is at least h(n-1), and at most h+1 time vertices per interval are involved. The union bound gives Pr(A)<=4(h+1)² exp[-c h(n-1)]. Using the exact original marginal of each replica, (2), Minkowski for each signed sum and Holder with exponents 4,4,2 in (4), obtain

    E_W |Cov(F_i,F_(m,i)^ref | E)|
       <= C |A|² beta^-2 w_i z_i (h+1) exp[-c' h(n-1)],   (5)

with c'=c/2 and a fixed constant. In this formula the event called A in (4) is distinct from the common running coefficient A of the source in section 2. The norms and probabilities are taken under the genuinely augmented law before averaging E; conditional Jensen gives the displayed bound. No conditional estimate uniform in every frozen exterior is needed. Different columns can use different fixed reference faces without changing the constants.

## 4. Paid contribution to the complete physical measurement

Define the exterior-mean response

    I_E=b^7 sum_m D_m Cov_W(E[F_0|E], E[F_m^ref|E]).

The law of total covariance is exact, even for the reflected nonsymmetric signed mark. Thus I-I_E equals the same four-frequency combination of the conditional covariance terms. By (1), (3), (5) and the vanishing of the coefficients for n<3,

    |I-I_E| <= C |A|² beta^-2 ||u||_ell² ||v||_ell²
                 a^7 h^7(h+1) sum_(n>=3) n^6 exp[-c' h(n-1)].

All constants are uniform in the admitted h>=1 and original periods; the factor of at most two for the two cyclic orientations is included. Since h(n-1)>=h+n-2, the h-dependent factor is bounded uniformly by a constant, and in fact by C exp(-c'' h) for some c''>0 after absorbing the polynomial. Consequently

    |I-I_E| <= C |A|² beta^-2 a^7 ||u||_ell² ||v||_ell² exp(-c'' h).  (6)

In particular no L^6 error inflation is necessary for this conditional component, and no upper bound on common absolute endpoint energies has entered.

Here is the qualified native-scale consequence. For the original fixed scalar section with coefficient A=a^-4 b_(N,p) of the [pinned section analysis](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md), suppose its actual signed original block coefficients and their reflections have bounded spatial physical support and absolute temporal mass u_x,v_x<=C a³. This is the usual fixed bounded spacetime test with its Riemann weights (or a bounded spatial smear at one time); the condition must be checked for the actual placement and normalization on the chosen pages. The number of spatial anchors is O(a^-3). Then ||u||_ell² ||v||_ell²<=C a³, and (6) gives

    |I-I_E| <= C beta^-2 |b_(N,p)|² a² exp(-c'' h).

If the previously qualified |b_(N,p)|<=a^-o(1) bound applies to these marks and beta>=1, the error is O(a^(2-o(1))). For h growing like a fixed positive physical duration divided by a, the same estimate beats any fixed mesh power under these polynomial budgets. This does not presume an arbitrary temporal smearing has the required absolute-mass budget, that all desired pages admit equal padded blocks, or that the full native continuum spectral correspondence holds. It pays this *one exact component* of the original four-frequency test after physical normalization, uniformly even in growing block width.

The remaining obstacle is precise:

    0 <= I <= I_E + the bound (6).

The original I is nonnegative by its physical transfer construction. I_E is a covariance functional of exterior-dependent means and need not separately have that representation or be nonnegative. In particular do not treat its terms as positive frequencies or infer a reduced Hamiltonian from the conditional expectation. A stationary latent-mode countercontrol illustrates this limitation: take an exterior variable consisting of independent centered unit-variance cosine/sine amplitudes, define F_j to be the corresponding pure Fourier mode, and let all randomness of F_j be retained. Its conditional covariance is identically zero, while its covariance functional selects one of the four divided-difference coefficients. The signs alternate with the nodes; a positive first-mode or negative second-mode value is possible for such a general stationary covariance. This is not a Wilson or positive-transfer counterexample, only a warning about assigning the original spectral positivity to the exterior-mean term. The interacting Wilson law must constrain that term. Removing another packing after conditioning cannot be justified by iterating the original-law product/screening argument on the induced exterior distribution; its interactions and conditional sources change.

## 5. Reproducibility and disposition

[Executed fixture](verify-four-frequency-column-innovation.py), local executed file and repository blob `69703fa4e819da446a1c8f71d7fd02dfff341f21` match exactly after correction of transcription-only differences. Python 3.13.5, mpmath 1.3.0, 70 decimal digit numerical comparisons. The analytic estimates above do not rely on numerical tests. The output:

    Python 3.13.5 mpmath 1.3.0
    exact endpoint derivatives 65
    exact derivative envelopes 455
    exact divided difference envelopes 195
    exact cyclic short-time envelopes 175
    high precision cyclic first-four envelopes 613
    exact nonconflicting original faces 748800
    exact single-column stencil assignment 19008
    exact spatial square budgets 9
    exact multitime connection events 128
    exact multitime exchange covariance identities 16
    exact stationary exterior sign controls 2
    exact total 768853
    high precision total 613

Most counted checks are periodic face-incidence and stencil-assignment assertions, not independent statistical experiments. The finite-state exchange tests enumerate exact two-copy conditional sums and explicit bond masks for disjoint multitime supports; they are not simulations of the interacting SU(2) measure. No independent referee of this new derivation has yet reviewed it. The input single-column marked-action and exchange estimates retain their earlier scope and verification status.

This is a quantitative partial bound for the actual original-action four-frequency response. It leaves the ambient exterior means as the sole unpaid term in this decomposition. Next attempt a genuinely interacting estimate of I_E (or a direct source-specific estimate of the original response that includes it), with the same signed normalization and ordered physical spectral correspondence. Do not multiply local screening estimates across sequentially eliminated layers or mistake conditional locality for physical spectral decay. No upper bound on the complete inverse-seven test, native invariant-mass inverse moment, common physical threshold, continuum construction, originality certification or mass-gap proof. Preserve the authoritative Calvin receipt, frozen manuscript and approved interface; research branch only, no Phase 15, main merge, publication or outreach.
