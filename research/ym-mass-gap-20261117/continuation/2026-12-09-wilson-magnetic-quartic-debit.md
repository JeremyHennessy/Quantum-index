# A positive quartic Wilson debit for the all-odd cutoff

December 9 UTC · Track A D1/C. The [all-odd bound](2026-12-09-wilson-magnetic-all-odd.md) used a triangular, merely first-order flat filter to bound the discarded part of one magnetic step by a two-time increment. Replace it by an explicit norm-contractive cutoff with quadratic flatness. Its error is paid by a genuine **nonnegative fourth difference of original-period Wilson correlations**. The new debit is strictly smaller in order on the actual kinetic square rotor; the conclusion does not follow merely from varying the lag in the old estimate. The full signed stresses and their normalization are still outside this result.

## 1. Positive quartic debit on the actual finite page

Keep A, a, N, ρ=A^N/Z, and the original spatial multiplier V as in the all-odd report, with C(j)=E_N[V(U_0)V(U_j)]=Tr(A^(N−j) V A^j V)/Z. For integers k≥1 and 4k≤N, put

    T_k(V) = C(0) − 4C(k) + 6C(2k) − 4C(3k) + C(4k).

It is nonnegative, exactly
     
    T_k(V) = Z^(-1) || [A^k,[A^k,V]] A^((N−4k)/2) ||_2².
    
Indeed, for a directed pair (i,j) its weight is λ_i^(N−4k)(λ_j^k−λ_i^k)^4/Z, multiplying |V_ji|². Binomial expansion gives the five correlations. Equivalently for an unordered pair with E_j≥E_i, q=e^(−a(E_j−E_i)), the combined weight is ρ_i(1−q^k)^4(1+q^(N−4k)). Each of the five correlations is finite by Schatten Hölder (the powers in its trace sum to N), so terms and the positive expression can be related first by finite energy truncations and then the trace bound. The q=1 pairs cancel. This is not the ordinary pathwise squared second difference, which would introduce different contact terms. No auxiliary short-period law, renamed energy or positive-path approximation is used.

## 2. Flat contractive cutoff and the improved explicit inequality

Let h_K(x)=sqrt(2/K) cos(πx/K) on [−K/2,K/2] and zero outside. It has L² norm one and weak derivative of norm π/K. For f_K(δ)=<h_K,h_K(·−δ)>, the Fourier measure of f_K is nonnegative and has mass one (Plancherel), so W_ji=f_K(E_j−E_i)V_ji is the same kind of contractive spectral convolution as used in the all-odd estimate (cf. [Arveson's spectral convolution, §1](https://www.isibang.ac.in/~soumyashant/misc/collected-works-of-arveson/1970s/1974_On_groups_of_automorphisms_of_operator_algebras.pdf#page=2)). It vanishes outside the same one-step band |δ|≤K, is self-adjoint, and satisfies ||W||≤||V||. Since h_K is real and nonnegative,
    
    0 ≤ 1−f_K(δ) = ½||h_K−h_K(·−δ)||_2² ≤ min(1, π²δ²/(2K²)).
    
The inequality is the integral form of translation continuity for an H¹ function, not a formal Taylor assertion. The explicit positive-support formula is f_K(δ)=(1−x)cos(πx)+sin(πx)/π for x=|δ|/K≤1. For δ≥0,
    
    1−e^(−kaδ) ≥ min(1,δ/K)(1−e^(−kaK)).
    
Consequently the alteration of V satisfies
    
    ||(V−W)ρ^(1/2)||_2 ≤ (π²/2) sqrt(T_k(V))/(1−e^(−kaK))².
    
The unordered pair on the left has directional weight ρ_i(1+q^N). On the right T_k has ρ_i(1+q^(N−4k)), which dominates it; this comparison avoids an extra factor sqrt(2). All powers and constants are in the original thermal units.

The detuning argument of the previous all-odd report used only contractivity and the width K. It is unchanged, so the new bound for its hard term is **8x² times this debit**, with exactly the same M,x and soft series. The original triangular filter is still valid: one may select the better *bound on the final contrast* because the soft term controls either auxiliary W. This is not a claim that either filter is the physical perturbing site field.

The chosen window minimizes the small-δ loss coefficient among normalized H¹ zero-extended windows on this fixed interval: ½||h'||² is the coefficient, and the first Dirichlet eigenvalue gives ||h'||²≥π²/K², with equality for the cosine. More generally no nontrivial even positive convolution measure can have 1−f=o(δ²): apply Fatou to the nonnegative (1−cos(tδ))/δ², yielding a lower limit at least half its second moment, possibly infinite. The improvement is thus not an invitation to assume a contractive compact cutoff with quartically flat loss.

## 3. Order improvement in a known actual Wilson comparator

Use the [kinetic square rotor](2026-12-09-wilson-thermal-rotor-collapsing-band.md) at **u=0** (actual Wilson temporal factors without the spatial tilt). The top-normalized eigenvalues are (I_(n+1)(b)/I_1(b))^4; V=χ_1/2 connects only n to n+1 and back with entry 1/2. Take L=Na tending to a fixed positive limit, m=sqrt(b/N)→∞, K fixed, and ka tending to a positive fraction of L no larger than L/4. The established Bessel controls ([underlying recurrence](https://dlmf.nist.gov/10.29)) give

    δ_n=E_(n+1)−E_n ≤ 4(n+2)/(L m²),
    Z ≥ c m,     Σ_n ρ_n(n+2)^p = O(m^p), p=2,4.

For the moment bound, use the report's exp(−n(n+1)/m²) majorant up to floor(b). Above floor(b), the remaining factor drops at least geometrically by exp(−N) per step. The fourth-power tail starting near b is bounded by C(b+2)^4 exp(−c b²/m²); dividing by the partition lower bound keeps it O(m⁴). On n∈[m/2,m] the thermal probabilities sum to a fixed positive amount and δ_n is between positive constants times 1/(Lm). Since ka is bounded away from zero, this gives matching lower orders. Thus sqrt(D_k(V)) is Θ(m^(−1)) while sqrt(T_k(V)) is Θ(m^(−2)); the denominator factors in the two estimates are bounded away from zero. The preceding triangular bound is order m^(−1), the new debit order m^(−2), on this same thermal page. The interacting tilted rotor requires its own quartic tail comparison and is not covered by this benchmark claim. The transfer inequality in Sections 1–2 itself applies with the spatial interaction present.

## 4. Scope and limits

An arbitrary distant pair and local gapped product spectators remain controls: the high-δ filter loss saturates at one, so an uncharged hard edge can still carry the entire nonlinear error; the spectator's Gibbs trace cancels exactly. The estimate is compatible with gapless Maxwell/log-soft and hidden-state controls. It gives neither an interacting sharp asymptotic for T_k nor an Ω gain for all retained native sources. Genuine nonabelian temporal curvature, signed exterior/midpoint cancellations, the physical source normalization and the inverse-5/2 target remain open. The decisive next step is an original Wilson bound on this signed five-time finite difference for the actual normalized source, or a genuine cancellation against the remaining signed bridge. Do not infer it from a one-step roughness bound.

The [4,902 diagnostics](verify-wilson-magnetic-quartic-debit.mjs) check the scalar cutoff and finite differences, plus Bessel recurrence convergence and order behavior on the kinetic comparator. The analytic statements above, not the diagnostic samples, are the basis of the asserted bound. Independent referee review and novelty determination are pending.
