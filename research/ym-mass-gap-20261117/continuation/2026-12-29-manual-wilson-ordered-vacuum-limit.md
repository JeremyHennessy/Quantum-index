# Fixed-physical-resolution vacuum reconstruction and the regulator-soft-line test

December 29, 2026 Atlantic · manual continuation · Track A1/C/D1/E interface · base `e1aa187dfcd62bcb9afccd1e9831029cf89776a6`. Following the [explicit vacuum-first cooling bound](2026-12-29-manual-wilson-vacuum-first-cooling.md), this study addresses the **admissible order of limits**, the exact vacuum spectral input needed from a continuum construction, and a direct long-time criterion for the remaining inverse fifth. It does not assert the necessary Wilson continuum convergence or a mass gap. Not an autonomous Calvin cycle.

## 1. Use the actual original vacuum rest measure at each regulator

For finite spatial regulator n keep the full ordered-time compact SU(2) Wilson Hamiltonian H_n = a_n K_n + κ_n W_n, a_n=(2κ_n)^(-1), with true normalized Gauss vacuum Ω_n and simple ground energy E_n. The physical energy calibration c_n>0 and real complete source calibration b_n (including the spatial-volume factor) must be supplied by the physical construction. Write

    G_n=c_n(H_n-E_n),
    S_n=b_n(κ_n W_n-a_n K_n),   R_n=2 b_n κ_n W_n.

The common overall sign is immaterial to the squared measure. On the vacuum-positive sector S_n and R_n agree exactly, because their difference is a multiple of H_n. Similarly their centered vacuum vectors agree. Consequently the homogeneous **complete signed source** has the original positive vacuum measure and Euclidean rest covariance

    μ_n(A)=||1_A(G_n)(R_n-<R_n>)Ω_n||²,  A⊂(0,∞),
    C_n(t)=∫ exp(-tω) μ_n(dω),   t>0.

Finite regulator means infinite compact-link Hilbert space, not a spin cutoff. R_n is bounded at each finite box. No uniform bound on its extensive norm or on physical covariance is assumed. The exact [original rest f-sum](2026-12-17-wilson-weak-rest-fsum.md) is in lattice units; it does not automatically furnish a physical moment.

At each finite n the prior explicit heat-kernel cooling schedule controls the true dissipative rest μ_(n,B) in total variation against μ_n, with physical scaling retained: ||μ_(n,B)-μ_n||_TV ≤ J_n² d_n(B), J_n=4|b_n|κ_n P_n, d_n(B)=2A_n exp[-(B-1/a_n)γ_n]. For every prescribed e>0 an original thermal inverse-fifth test restricted to frequencies ≥e therefore has error at most e^(-5) J_n² d_n(B). This is only an arbitrarily cold vacuum-first diagonal on each finite box, not the physical continuum limit or a statement about the full thermal inverse moment.

## 2. An exact fixed-window bridge from separated vacuum time data

**Conditional input E_rest.** Suppose for the *same physically normalized homogeneous rest source* the true original vacuum covariances C_n(t) converge to a finite C(t) for every fixed physical t>0. This includes the spatial summation and volume limit stipulated by the actual existence construction. We do not assume the construction currently establishes E_rest; convergence of individual local correlators is not enough.

Fix t₀>0. Define finite positive measures λ_n on the compact interval [0,1] as the pushforward of exp(-t₀ω) μ_n(dω) by x=exp(-t₀ω). Then

    ∫ x^k λ_n(dx) = C_n((k+1)t₀),    k=0,1,...

The total masses C_n(t₀) are bounded. Compact weak subsequences exist, and every subsequential limit has the same moments C((k+1)t₀). Polynomial density in C([0,1]) proves uniqueness of the weak limit λ and hence convergence of the whole sequence. There is no mass at x=0: λ_n([0,r])≤sqrt(r) C_n(t₀/2), from the definition and the uniform boundedness of C_n(t₀/2); the same conclusion for λ follows by continuous cutoffs approaching zero. Thus define μ on [0,∞) as the pushforward of x^(-1)λ(dx) on (0,1] by ω= -log(x)/t₀. This is a locally finite positive measure. For all t≥t₀, the transform formula for C(t) follows immediately by testing x^(t/t₀-1) (including the constant when t=t₀). For all 0<t<t₀ the tail in the original transform past Λ is bounded by exp(-tΛ/2) C_n(t/2); the same weighted bound for μ follows from convergence on compact intervals and monotone approximation. Taking Λ→∞ shows

    C(t)=∫_[0,∞) exp(-tω) μ(dω),  all t>0.

Crucially λ may have mass at x=1, i.e. μ may have mass at ω=0, despite the strictly positive-frequency definition of each μ_n. The vacuum mean was subtracted before the limit; that does not itself preclude a limiting stationary contribution. The existence/clustering argument must rule it out. For t≥t₀, dominated convergence proves lim_(t→∞) C(t)=μ({0}).

For any real Lipschitz test f supported in a fixed physical band [e,M] with 0<e<M<∞, define F(x)=f(-log(x)/t₀)/x, extended by zero at x=0 and x=1. F is Lipschitz on [0,1], with for example L_F ≤ exp(2t₀M)(||f||∞+Lip(f)/t₀). The required weighting is essential: ∫ f μ_n = ∫ F λ_n, not ∫ f(-log x/t₀) λ_n.

Here is a finite quantitative certificate from positive-time vacuum data. For integer m≥1 use the Bernstein polynomial B_m F(x)=Σ_(k=0)^m F(k/m) binom(m,k)x^k(1-x)^(m-k). Binomial variance and Cauchy–Schwarz give ||B_mF-F||∞≤L_F/(2sqrt(m)), and expansion in monomials gives coefficient ℓ¹ norm ≤3^m||F||∞. If Δ_(n,m)=max_(1≤j≤m+1)|C_n(jt₀)-C(jt₀)|, then

    |∫ f dμ_n - ∫ f dμ|
       ≤ L_F [C_n(t₀)+C(t₀)]/(2sqrt(m))
           + 3^m ||F||∞ Δ_(n,m).

There is no finite-sample stability claim for the inverse fifth with cutoff removed: the factor L_F grows as the low-frequency cutoff shrinks, and the coefficient price grows with m. For each *fixed* f, first take n→∞ at fixed m, then m→∞. This proves convergence of the entire compact positive physical band. The earlier [Matsubara stability falsifier](2026-12-21-stress-matsubara-inverse-moment-instability.md) is consistent: finitely many data do not determine the uncut inverse moment. Here the input is actual convergence of separated vacuum Euclidean time data, not exact finite-temperature harmonics.

The original finite-box cooling schedule can be used with this conditional bridge without changing the signed source. For any positive target error choose B_n so J_n² d_n(B_n) times ||f||∞ is below it. One can choose a single sequence with error tending to zero for all fixed cutoff inverse-fifth tests by requesting J_n² d_n(B_n)≤τ_n e_n^5 for τ_n→0 and e_n→0, since these tests have norm at most e^(-5) for fixed cutoff e≥e_n. This pays the thermal-to-vacuum readout error, **not** vacuum-to-continuum convergence at the simultaneous cutoff e_n.

## 3. Precise ordered criterion for the continuum positive-frequency D1 target

Let φ(s)=min(1,max(0,s-1)) on nonnegative s and χ(ω)=1 for ω≤1, max(0,2-ω) for ω>1. For e>0 set

    f_e(ω)=ω^(-5) φ(ω/e) χ(ω) for ω>0, f_e(0)=0.

Each f_e is compactly supported away from zero and Lipschitz. For fixed positive ω it increases to ω^(-5)χ(ω) as e↓0. By §2 and monotone convergence,

    lim_(e↓0) lim_(n→∞) ∫ f_e dμ_n
        = ∫_(0,∞) ω^(-5)χ(ω) μ(dω).

Thus, **conditional on E_rest**, the required continuum positive-frequency inverse fifth on (0,1] is finite exactly when the ordered fixed-resolution bounds are uniformly finite as e decreases. The taper on (1,2] adds a finite local cost. A limiting zero atom must be separately excluded; it is intentionally not included by the positive cutoff. This criterion does not require bounding every finite-regulator line simultaneously below a vanishing cutoff, and does not on its own prove any limit exists. If the project's proof route requires the stronger regulator-uniform inverse estimate to construct E_rest, it must still pay that stronger estimate. Do not reverse or silently replace that route.

There is an equally direct long **physical** Euclidean-time test on the same limiting source. Assume μ({0})=0, as is separately required for the connected vacuum. For any T>0 positive Tonelli gives

    ∫_T^∞ t^4 C(t) dt = ∫_(0,∞) ω^(-5) Γ(5,Tω) μ(dω),
    Γ(5,z)=exp(-z)(z^4+4z^3+12z²+24z+24).

The multiplier Γ(5,Tω) lies between Γ(5,T)>0 and 24 for 0<ω≤1. The ω≥1 portion is finite: by splitting exp(-tω) into two factors its integrated kernel is ≤768 exp(-Tω/2) on that portion, and C(T/2)<∞. If μ has a zero atom, the time integral instead diverges from its constant contribution. With no zero atom, the low positive inverse fifth is therefore finite **if and only if** this large-time integral is finite. Since C is nonnegative and nonincreasing, dyadic time integrals compare with (2^j T)^5 C(2^j T) at successive endpoints, with exact interval factor 31/5. The equivalent condition is

    Σ_(j≥0) (2^j T)^5 C(2^j T) < ∞.

Example sufficient rate: C(t)≤const t^(-5) (1+log(t/T))^(-1-δ), δ>0, for t≥2T. A critical Maxwell C(t) proportional to t^(-5) fails logarithmically (the existing [Maxwell rest density](2026-12-19-maxwell-local-time-primitive.md) is proportional to ω^4). A strictly gapped scalar source with finite C(T/2) passes exponentially, but passing this moment does not prove a common dense-family gap.

## 4. Actual compact chamber control: why a uniform uncut regulator requirement is strictly stronger

Use any one nontrivial finite connected SU(2) Wilson plaquette chamber with H₀=aK+κW at a fixed positive coupling and normalized actual gauge-invariant vacuum ψ₀. For example take the four-link open elementary square and impose Gauss at its vertices. The compact positive heat law gives a simple vacuum and isolated positive first excitation. Its nonconstant bounded W is a genuine plaquette function on product Haar; positivity of ψ₀ implies (W-<W>)ψ₀≠0. The exact signed rest source S₀=κW-aK therefore has nonzero centered vacuum measure μ₀, finite total mass and a positive finite-regulator threshold. In particular 0<I₀=∫ω^(-5) μ₀(dω)<∞.

Consider a deliberately **inhomogeneous disconnected** two-chamber gauge Hamiltonian H_ε=H₀⊗I+ε I⊗H₀, ε>0, and its corresponding whole signed source normalized by sqrt(2),

    S_ε=(S₀⊗I+ε I⊗S₀)/sqrt(2).

Both the kinetic and magnetic terms of the second chamber are scaled together: this is the signed coupling derivative of the scaled energy with the same fixed clock factor. It is not one homogeneous physical Wilson coupling ray. The full ground state is ψ₀⊗ψ₀, positive and unique. Centering both terms makes their excited vacuum vectors orthogonal; the exact measure is

    μ_ε = (μ₀ + ε² (D_ε)_* μ₀)/2,    D_ε(ω)=εω.

All bounded tests, including every fixed-resolution truncated inverse fifth, converge to those of μ₀/2 with error ≤ ε²||f||∞ μ₀((0,∞))/2. Every fixed positive-time rest covariance converges likewise. Yet the whole inverse fifth has a soft-chamber contribution ε^(-3) I₀/2. Even the integral restricted to (0,1] diverges, because any fixed compact positive band with nonzero μ₀ mass eventually falls below 1 under D_ε. The visible limiting scalar measure is gapped; no claim is made about the gap of a limiting theory retaining the invisible chamber. This is a genuine compact Wilson chamber source calculation, not a counterexample on the connected homogeneous logarithmic weak-bare path. It falsifies the inference from convergence of all fixed spectral windows (even all positive-time correlators) to uniform regulator inverse fifth, and shows a needlessly strong uncut estimate can fail although the ordered continuum scalar target passes. It is not permission to disregard soft lines in the actual dense-family gap problem.

One more guard: local convergence alone cannot justify rest convergence. The positive translation-invariant covariance kernel on V sites

    C_V(t;x,y)=δ_(xy) exp(-t)+V^(-1) exp(-Δ t), Δ>0,

is a direct sum of positive spectral rank-one and diagonal contributions. Pointwise its collective term vanishes as V→∞, but the volume-normalized rest sum (1/V)Σ_(x,y) C_V(t;x,y)=exp(-t)+exp(-Δt) retains it. This is an abstract covariance counterexample, not a local Wilson Hamiltonian. It identifies precisely why E_rest must keep correlated exterior means and control spatial summation, rather than relying on a local convergence assertion.

## Decision and next work

This establishes a conditional but exact bridge from **actual physically normalized original-vacuum rest time data** to continuum positive-frequency truncated response, a necessary/sufficient large-physical-time scalar criterion, and a compact genuine-chamber discriminator for incorrect simultaneous regulator requirements. It does not establish E_rest, uniform vacuum infrared suppression, actual admissibility of the ordered-time/continuum/volume choices, or the physical mass gap. Standard positive-measure reconstruction and elementary spectral tools are used; no novelty or independent referee claim.

The next substantive native task is to establish or falsify E_rest along the required construction, specifically the complete spatially summed connected stress at fixed physical time with its true calibration and exterior means, and then a genuinely interacting upper bound that beats the critical t^(-5) tail in that limit. The zero stationary atom requires a separate clustering check. Do not try to obtain the whole theorem by improving finite time filters, global compact cooling constants, or by declaring regulator-soft lines harmless without proving source convergence. D1, D2 and E remain open. Preserve the frozen manuscript/readiness and actual worker receipt.

[Finite structural replay](verify-manual-wilson-ordered-vacuum-limit-2026-12-29.mjs) checks exact Bernstein coefficient and pointwise Lipschitz-error inequalities, the rescaled chamber spectral algebra, collective-rest kernel and dyadic interval comparison; it passed 16,047 exact finite assertions locally (Node v24.24.0). These are not simulations or independent proof review.
