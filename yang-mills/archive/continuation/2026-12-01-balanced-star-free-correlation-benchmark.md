# The balanced staple scalar couples to long modes in the quadratic benchmark

**Scope.** This computes the weak-field symbol of the actual projected observable and its leading separated coefficient in a noncompact Gaussian comparison model. It does not use the Gaussian comparison as the continuum limit of the interacting Wilson measure. The test asks whether the [coherent grouped local source](./2026-12-01-parity-paired-staple-source.md) is kinematically blind to slow modes.

## Local weak-field symbol

Write six staples in a common frame as B_i=B₀ exp(Y_i/√β+O(β⁻¹)), with bounded pure-imaginary Y_i and bounded Lie-algebra remainder. Identity 36−r²=Σ_{i<j}|B_i−B_j|² and r→6 give

    Mβ(s) = 3/2 + (1/2) Σ_i |Y_i−Ȳ|² + o(1).

Indeed β(6−r) tends to (Σ_{i<j}|Y_i−Y_j|²)/12; the other term κ(1−m(κ)) tends to 3/2. No choice of common infinitesimal frame affects the variance. On linearizing the Wilson star around identity, the six relative Y_i compared to the selected link are, up to overall conventions, the two oppositely signed discrete curls in each plane (μ,ν) through that link, at fixed translates. Denote the resulting quadratic observable without the constant by S_μ. For a slowly varying curvature F, the six values are ±F_{μν} for ν≠μ to leading order, so the homogeneous low-momentum symbol of S_μ is

    H_μ = Σ_{ν≠μ} |F_{μν}|².

Thus subtracting the staple mean does not remove the leading curvature square. In the exact lattice stencil the mean is itself a sum of fixed differences of parallel face curls, hence its Wick contributions to the large-distance coefficient are subleading.

## Separated covariance in the free lattice comparator

Take three independent Gaussian vector potentials on Z⁴ with Fourier covariance δ_{μν}/hat(k)² per color, hat(k)²=Σ 4 sin²(k_j/2), and use the forward-difference curl. This is a convenient gauge for the three independent linearized Maxwell fields; all statements here are about their curls. The long-distance curl covariance equals the fixed-shift continuum double derivative of G(x)=1/(4π²|x|²), up to O(|x|⁻⁵). To see the error bound, use a smooth Fourier cutoff at k=0. The homogeneous principal curl symbol is the product of two linear curl symbols divided by |k|². Its difference from the lattice symbol, including any fixed shifts, is order |k| with each differentiated order lowered accordingly. In dyadic shells of size r in four dimensions, the resulting Fourier coefficients are bounded by C r⁵ min(1,(r|x|)⁻⁶), by six integrations by parts along x. Summing bounds the error by C|x|⁻⁵; the smooth outer part is rapidly decaying. The cut-off homogeneous symbol has the same leading transform away from the origin as the uncut double derivative (integrating the high-frequency difference by parts). The normalization agrees with the standard massless [lattice Green function](https://arxiv.org/abs/2101.04717).

At x=t e₀, the scaled Hessian 4π²t⁴ ∂ᵢ∂ⱼG is diag(6,−2,−2,−2). Thus in the oriented face basis (01,02,03,12,13,23), the leading curl cross-covariance matrix for a color is diag(−1,−1,−1,1,1,1)/(π²t⁴). The signs do not suppress the curvature-strength covariance: Wick pairing squares these entries and multiplies them by two per color. For identical directions there are three shared face types; for distinct directions there is one. Fixed offsets and the mean subtraction preserve the leading coefficient. Hence for the **centered lattice quadratic** observables,

    Cov(S_μ(0),S_ν(t e₀)) =
        [18 if μ=ν, 6 otherwise] /(π⁴ t⁸) + O(t⁻⁹).

For any nonzero real vector w of direction weights, the leading autocovariance coefficient is (12 Σ w_μ²+6(Σ w_μ)²)/π⁴. No direction-only constant balancing cancels it, even for Σw=0. An independent integer check evaluated all 36 face pair contractions and all 16 direction covariances, obtaining the displayed diagonal and off-diagonal coefficients exactly.

## Research decision

These bounds eliminate a kinematic explanation of decay for this projected observable. Even a well-controlled local/auxiliary representation, contact subtraction and direction weighting leave a genuine algebraic mechanism in the quadratic comparator. A proof of interacting exponential decay must exhibit a distinctly non-Gaussian scale effect. The comparator does not decide the true Wilson covariance, and in particular does not show the compact model is gapless. Do not optimize this local representation again unless there is an actual compact Wilson estimate that uses it.