# Ordinary-field local cooling modulus for the full Wilson rest detector

Track A C/D1 · base `6716ecc119d8a7f186481e06123976c4486ecb2d`. In the actual continuous-time compact spatial SU(2) Wilson model, the local reduced-state error for the complete original rest detector can be paid at a near-linear modulus, with a logarithmic ordinary-field cost instead of the square of the bare magnetic norm. This supplies a calibrated sufficient reduction, **not** the needed local cooling rate or a bound on the unchanged vacuum signal.

## 1. Claim in the actual Hamiltonian normalization

Set H=−aΔ+Σ_p V_p, V_p=κw_p, a=(2κ)⁻¹, κ≥1, on the even periodic boxes from the [natural-energy estimate](2026-12-20-wilson-natural-energy-magnetic-chessboard.md). Use the exact vacuum ω₀ and true physical Gibbs state ρ_B at B≥2+b log(2+κ). All positive differences of the original signed homogeneous stress coincide with M=2Σ_p V_p/√N, since their difference is proportional to H. The claim does not replace the original thermal period. Let `D_η(A;ρ)=∫ h_η(w) μ_(A;ρ)(dw)` for the positive dissipative Bohr measure, `h_η(w)=(w/η)sinc(w/(4mη))^(2m)`, m≥5, 0<η≤1. Its testing kernel has bounded L¹ norm and support |t|≤1/(2η) by the [finite-ball detector](2026-12-15-wilson-finite-ball-magnetic-shell.md).

Let A_η=1+η⁻¹+log(2+κ). Take a kinematic link ball of radius R≥C A_η about the reference plaquette, with collar, and let δ_R be the maximum trace-norm difference of the two **actual full-state restrictions** over anchor orientations. Use boxes large enough to contain the ball without wrap. Define `l(δ)=1+max(0,log(1/δ))` for δ>0 and set δl(δ)²=0 at δ=0. Then

    |D_η(M;ρ_B)−D_η(M;ω₀)|
      ≤ C_m A_η³ δ_R min{(1+κ)²,l(δ_R)²} + C_m exp(−cR),       (1)

uniformly in exterior volume. The trace norm is not assumed small; in particular a local reduced Gibbs state is not replaced by the vacuum or by a Gibbs state on the smaller ball. This estimate compares the entire original positive-frequency scalar detector at two states, not just a band below a common energy cutoff.

## 2. Rare mixed terms can be included directly in the detector difference

For L≥1 take the same smooth cutoff χ as in the [full rest clipping estimate](2026-12-20-wilson-volume-uniform-rest-tail-clipping.md), R_p=V_pχ(V_p−L), Q_p=V_p−R_p. Then ||Q_p||≤L+1. In **each** of the two original stationary states, Tr ρ R_p²≤C e^(−cL) and the local second moments of V_p,Q_p are ≤C. For any mixed commutator with at least one R endpoint and the other R or Q, Cauchy–Schwarz in that same state gives an absolute cap C e^(−c'L), uniformly in time and separation. This uses actual second moments, not independence.

All these smooth marks, plus the original V_p, obey a state-independent commutator cone bounded by

    C(2+κ)^C (1+|t|) exp(−μ d+v|t|).

For L≤2κ, extend each scalar multiplier from [0,2κ] with a fixed bump at scale κ. First derivatives in link coordinates and the Fourier first-moment norms of these functions are polynomial in κ uniformly in L, as in the cited clipping argument. Apply the [all-spin force cone](2026-12-17-wilson-all-distance-magnetic-cone.md) then Fourier functional calculus. For L>2κ, R_p vanishes and Q_p=V_p. The same cones hold after removal of any collection of complete plaquette terms: the force-path matrix is dominated entrywise by the original matrix and aκ=1/2 fixes its speed. No electric site cutoff is needed. As in the full clipping argument, split the spatial sum at a sufficiently large multiple of A_η+L, and use the tiny cap inside and the exponential cone outside. In the mixed case adjust c to c'. The normalized rest index sum cancels one factor N by translation. Integration against the original compact-time kernel therefore gives, for either state,

    |D_η(M;ρ)−D_η(2Σ_p Q_p/√N;ρ)|
       ≤ C_m e^(−cL)(A_η+L)³.                              (2)

This expands the two actual mixed commutators and the tail-tail term. It does not discard their signs in the physical signal: it bounds the absolute error after adding them. The rare budget is **linear for the squared response**, not an assertion of a static covariance bound for a spatial sum.

## 3. Pay the state difference using the ordinary detector

Keep all link kinetic terms and only complete plaquettes in the radius-R ball for the comparison dynamics. For |t|≤1/(2η), bound the error in evolving a reference Q_p by Duhamel against omitted V_q. Those plaquettes have distance at least R−O(1); the same cone applies to [(truncated Q_p)(t),V_q]. Summing spatial shells, integrating time and then summing over the retained second endpoints d≤R/2 costs only a polynomial in κ,R,1+|t| times exp(−μR+v|t|). Outside R/2, bound the full commutator tail by the cone with the same type of polynomial. The hypothesis R≥C A_η, with sufficient absolute C, absorbs both speed and logarithm of the polynomial prefactor into exp(−cR). This Duhamel step is a bounded magnetic perturbation of a common unbounded kinetic part and makes no approximation to either state or its Gauss constraint.

For the retained ordinary row in truncated dynamics, the cap 2||Q_p||||Q_q||≤C(L+1)² is valid as an operator norm. Split at C A_η and use the same cone outside; its norm sum is bounded by C(L+1)² A_η³. The row is supported in the ball, so the difference of its expectations costs δ_R times that norm. Integrate the compact-time kernel and use (2) twice:

    |ΔD_η| ≤ C_m[(1+L)² A_η³ δ_R + e^(−cL)(A_η+L)³+e^(−cR)].

For δ_R≤1 choose L=K l(δ_R) with fixed sufficiently large K, absorbing (1+L)³ in the exponential. The bound becomes C_m[A_η³ δ_R l(δ_R)²+e^(−cR)]. For δ_R>1 a fixed cutoff suffices. For δ_R=0 let L exceed 2κ instead; the rare term is exactly absent. Independently choosing Q_p=V_p from the outset gives the (1+κ)² branch with no rare cost. This proves (1). For exact reduced-state difference zero the only error is leakage outside the chosen finite ball. Correlated exterior means are still included in the original restrictions.

## 4. What would pay the calibrated infrared comparison

At a prescribed r_j=2^(−j) physical resolution, let η_j=r_j/c_time≤1 and physical mark ZM on the same regulator. The sufficient square-detector error is the sum of the right side of (1) times `r_j^(−5)|Z|²`, with `A=A_(η_j)` and actual reduced-state error δ_(R_j). If that budget were bounded uniformly along the prescribed regulator/volume path, the dyadic detector comparison would be paid. For example, at fixed κ and fixed calibration, δ_(R_j)≤C r_j^(8+e), e>0, with R_j≥C A_(η_j) gives summability. This example is a requirement, **not an estimate for Wilson**. Choosing a larger R decreases the leakage term but may increase δ_R; no interchange of the physical limits is used.

For reference, at a *single* calibrated positive measure, the dyadic detectors are equivalent to the infrared inverse fifth up to explicitly bounded ultraviolet leakage. On η≤w≤2η the test is positive uniformly. Pointwise, for r_j≤1, `Σ_j r_j^(−5)h_(r_j)(w)≤C_m w^(−5)`: split r_j≥w and use h≤w/r_j; on r_j<w use h≤(4m)^(2m)(w/r_j)^(1−2m) and a geometric series because 2m>6. The shell that contains w gives a matching lower bound for 0<w≤1. A uniform ultraviolet bound in calibrated units is separate; this inequality cannot conceal a divergent calibrated high-frequency tail. This compares **dissipative** measures. To bound the Gibbs forward shell from it costs the explicit extra factor [1−exp(−Bη_j)]⁻¹, which must not be silently absorbed when Bη_j→0.

## Decision and controls

Compared to the [previous norm-based cooling bound](2026-12-17-wilson-force-cone-rest-cooling.md), the state-discrepancy price uses the true ordinary field scale, not κ², and a compact-time horizon, retaining all common thermal energies. Compared to the [earlier finite-ball detector](2026-12-15-wilson-finite-ball-magnetic-shell.md), the new part is the ordinary-field modulus with the **full** mixed rare debit and a weak-coupling force-cone comparison. It still charges causal volume. The [exact gapped thermal comparator](2026-12-20-gapped-ordinary-thermal-bohr-weight.md) explains why δ_R at fixed R, no matter how small, cannot simply be declared uniformly summable as r→0. Nor does paying (1) imply absolute vacuum suppression: Maxwell and log-soft spectra can have zero thermal-vacuum comparison error when taken directly in the vacuum and still fail the moment. Hidden states and common spectral thresholds are separate. Next establish actual scale-dependent local/source-weighted cooling or signed Wilson low-band suppression, not a refinement of the paid rare term.

[Internal replay](verify-wilson-ordinary-local-cooling-modulus-2026-12-20.mjs): 124,000 spatial-shell, trace-pairing and dyadic-budget assertions. The analytic cone, positivity and comparison argument, not finite fixtures, establish (1). No external review, isotropic time-step transfer claim or physical gap claim.
