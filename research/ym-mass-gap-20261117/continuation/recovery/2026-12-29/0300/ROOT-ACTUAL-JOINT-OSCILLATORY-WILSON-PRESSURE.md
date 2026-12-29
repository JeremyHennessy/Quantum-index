# Track A — joint oscillatory source pressure at actual thermal field strength

Dec29 03:00 UTC. New extension of Dec28 22:30 real-conjugation pressure: replace the worst-case gradient cost O(kappa) by the actual original named-plaquette pressure, simultaneously for arbitrary spatial and temporal profiles. It pays a nonlinear rare-source bound at resolved native frequencies, with no independence and no surrogate Gibbs state. It does not control the remaining small positive physical Bohr weight. Work on original finite compatible periodic compact SU(2) Gauss Hilbert, H=-(2κ)^(-1) Δ+V, V=Σ_p V_p, V_p=κ(1-ReTr U_p/2), original period B. Restrict to established native named-pressure regime (Dec26 03:30, Dec28 08:30: compatible even/dyadic tori, N≥log(2+κ), B=nL, n multiple four, L∈[2,4]), using actual one-time pressure

    E_original exp(c0 Σ_{p∈A} V_p(X_t)) ≤ exp(C0 |A|)

for arbitrary named finite sets A at one time. This is prior actual spacetime pressure, not a newly assumed independent-site bound.

## 1. Original state gives nonuniform pressure, including dense coherent profiles

For nonnegative a_p≤c0, write a/c0 as convex combination of indicators of upper level sets (include empty set if needed). Convexity of log E exp(Σ a_p V_p) gives

    log E exp(Σ a_p V_p) ≤ (C0/c0) Σ a_p.

This is valid for all weights, including weights correlated only deterministically; no Hölder loss proportional to the entire volume or support count. Time-position stationarity plus Jensen on the original periodic path, and Feynman-Kac, imply for every bounded deterministic nonnegative coefficient vector u with B u_p≤c0,

    log Tr_phys exp[-B(H-Σ u_p V_p)] / Tr_phys exp(-BH)
       = log E exp[∫_0^B Σ u_p V_p(X_s) ds]
       ≤ (C0/c0) B Σ u_p.

Equality is at the original period, not a replacement of its Gibbs state in the final estimate. Pointwise coefficient limit is essential.

## 2. Actual joint real-conjugation pressure

For any smooth real periodic scalar primitives g_p(t) (each can subtract a constant), put G(t,X)=Σ_p g_p(t)V_p(X). The original FK moment for W=∫ Σ g'_p(t)V_p(X_t) dt equals trace of the tilted evolution of H-∂_tG divided by Z. Let u=e^G v. Then v'=-H_G v, H_G=e^-G H e^G; periodicity gives trace equality by endpoint similarity. All multipliers are gauge invariant and bounded at each fixed finite regulator; no modifications to original seam, source or physical projection. Hermitian part on smooth core is H-Γ(G), Γ=(2κ)^(-1)|∇G|². The first-order term is skew-adjoint as a quadratic form. For single plaquette, quaternion spherical gradient squared of t_p on each link is 1-t_p²≤2(1-t_p), and incident multiplicities bounded. Cauchy on each link gives

    0≤Γ(G(t))≤C1 Σ_p g_p(t)^2 V_p.

No small field approximation. Thus if C1 B max_{t,p}|g_p(t)|²≤c0, the pressure interface §1 applies to K(t)=H-C1Σ g_p(t)^2 V_p.

For finite true physical eigenbasis Galerkin P, compress H_G and K. Alternating tensor norm differential inequality, using the Hermitian form lower bound and Ky Fan minimum for sums of eigenvalues, gives
    Σ_{i≤k} log s_i(U_{G,P}(B)) ≤ -∫_0^B Σ_{i≤k} λ_i(PK(t)P)dt
for all k, eigenvalues sorted ascending. The vector on right is decreasing in i after negative integration. Weak log-majorization followed by convex increasing exp bounds Tr|U| by Σ_i exp(-∫ λ_i). Generalized Hölder (first finite time simple functions; continuity) over eigenindex sums bounds the latter by
    exp[(1/B)∫_0^B log Tr exp(-B PK(t)P) dt].
Minmax bounds the compressed positive heat trace by actual physical heat trace of K(t), NOT an exponential operator ordering. Bounded potentials at fixed regulator justify continuity. Galerkin energy/weak parabolic convergence and trace-norm l.s.c. as in 22:30 applies also to arbitrary smooth G here. Similarity yields genuine positive original FK moment ≤ trace norm. Combining:

    log E_original exp(Σ_p ∫ g'_p(t) V_p(X_t)dt)
       ≤ C2 Σ_p ∫_0^B |g_p(t)|²dt,
    provided B max_{p,t}|g_p(t)|²≤c0/C1.

All common thermal energies and original spatial interaction are retained; no assumptions about exterior mean decorrelation. This is a restricted multidirectional Bernstein mgf, not unrestricted Gaussianity. It improves the old sup-gradient κ penalty rather than merely changing normalization. The named-set pressure is used only at original law; no extrapolation to other couplings needed.

## 3. Source-normalized consequences, and limits

For fixed real profiles w_p and a nonzero Matsubara m (ω=2πm/B) let X=(2/B)∫ cos(ωt) Σ w_p V_p(X_t)dt. Use g_p=2λw_p sin(ωt)/(Bω). Estimate log E e^{λX}≤A λ², A=C||w||₂²/(Bω²), for |λ|≤L=c√B |ω|/||w||∞. Optimizing λ=min(u/(2A),L/2) and both signs,

    Pr(|X|≥u)≤2 exp[-c min(Bω²u²/||w||₂², √B |ω|u/||w||∞)].

Numerical constants absorb C, c. For coherent root w=1/√N (N face count or fixed incidence equivalent spatial count), quadratic regime extends up to order sqrt(N/B)/|ω|, with width O(1/(sqrt(B)|ω|)), no κ. For spatial average 1/N width O(1/sqrt(BN)|ω|), same quadratic-to-linear transition at O(1/(sqrt(B)|ω|)); tail exponent first term BNω²u² and second sqrt(B)N|ω|u. More generally vector of simultaneous oscillatory fields uses any coefficients with primitive sum obeying the max condition; the full l² sum over space and time appears rather than count of modes. Fixed q moments integrate the tail to ||X||_q ≤ C_q(||w||₂+||w||∞)/(sqrt(B)|ω|)≤2C_q||w||₂/(sqrt(B)|ω|). For constrained high native band ω∈[ω0,ω1] fixed, root Fourier coefficient moments O_q(B^-1/2) genuinely remove log coupling. Cauchy implies any two such (possibly correlated) amplitudes product L²≤C/B for normalized roots. At mesh a and B∝a^-1, choosing threshold log(1/a)/sqrt(B) gives superpolynomial tail for root if N≫log²(1/a); exceptional product weighted by a ratio of bounded L² can be made supermesh by integration of the same Bernstein tail using Hölder. These are actual rare-event bounds, not assertions small absolute error gives small relative error. For ratio whose norm grows polynomially in a^-1, same calculated supermesh factor pays that norm; its norm must be separately justified.

At global rest, exact nonstatic J=T−V=H−2V, so the magnetic root is the genuine nonstatic signed source in spectral comparisons. But imaginary-time Fourier amplitudes include hard Bohr differences. The lower bound on raw slow Euclidean root in 22:30 still applies, and physical ω∼a makes these bounds diverge. Even O(B^-1) product does not make physical normalization or sums over O(B) paired frequencies small. No inference about spectral inverse fifth, true relative low-Bohr source weight or common physical gap. Maxwell meets analogous gradient and pressure bounds, and hidden low-energy spectral weights can preserve the new estimates: for each fixed native high ω, resolvent covariance ∝(2 d/(d²+ω²)) times spectral amplitude, arbitrarily small d can hide mass even with bounded high-frequency response. Actual low-mode interacting upper and physical normalization remain decisive.

Next: exploit the joint nonuniform primitive estimate in source-weighted dense perturbation only when a relative nonstatic projector removes hard Bohr contact; otherwise pivot to interacting ambient neutral dynamics rather than optimize the resolved-frequency bound.

## 4. Uniform all-mode control at increasing terminal period (collective, no independence)

Let X_j be the real sine/cosine Fourier coordinates above for a set of M distinct real harmonics in fixed native frequency band 0<ω0≤|ω_j|≤ω1 (both quadratures allowed). For any real unit vector v in R^M, orthogonality gives the combined temporal primitive squared integral ≤C/(Bω0²), and Cauchy gives its pointwise maximum ≤C √M/(Bω0). With common arbitrary real spatial w, §2 implies
    log E exp(λ v·X) ≤ C λ² ||w||₂²/(Bω0²),
    |λ|≤c sqrt(B/M) ω0/||w||∞.
Take an ordinary Euclidean 1/2-net of the unit sphere of at most 5^M points (maximal separated net by volume packing); ||X||₂≤2 max_{v in net}|v·X|. Union bound yields
    Pr(||X||₂≥u) ≤ 2 5^M exp[-c min(Bω0²u²/||w||₂², sqrt(B/M)ω0 u/||w||∞)].
Choose full rest root ||w||₂=1, ||w||∞=1/sqrt(N), M comparable B, N≥c_* M². At u=K sqrt(M/B)/ω0 the minimum is at least min(K² M,K sqrt(N)), hence for large fixed K the event has probability ≤C exp(-c_K M). For the spatial average divide u by sqrt(N), same probability. With B~a^-1, N~a^-3 at fixed physical spatial volume, this exponentially small rare joint event beats fixed polynomial calibration and source-ratio norms. Tail integration shows all fixed moments of ||X||₂ exceptional parts obey the same exponential up to polynomial factors. This improves the worst-gradient bound on the entire growing native-frequency band by removing sqrt(κ) on its norm, not merely individual coordinates or fixed mode sets. Any pair contraction X^t A X with ||A||≤1 is absolutely dominated by ||X||²; norm remains order ONE on the root, so the *typical* coherent low-difference signal and all physical soft frequencies remain uncontrolled. The pressure argument therefore pays exceptional many-mode populations but cannot justify a relative error estimate on the surviving normalized source.
