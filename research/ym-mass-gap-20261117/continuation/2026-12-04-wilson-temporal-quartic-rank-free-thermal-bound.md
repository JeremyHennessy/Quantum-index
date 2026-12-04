# Rank-free original-period bound for the temporal quartic residual

December 4, 2026 UTC · Track A / C–D1 · base `82458b9335f1e43c0c254b189e4317a061c77412`. The [exact temporal quartic regression](2026-12-04-wilson-quartic-exact-temporal-regression.md) controlled its absolute kinetic defect but left a possibly large magnetic-sandwich leakage and rank budget. On the actual isotropic compact Wilson law a **different relative factorization** pays the balanced thermal mass of each marked temporal edge at order β⁻⁴, independent of volume, rank or electric cutoff. This does not estimate the spatial angular term or the fully physically normalized native response.

## 1. A relative kinetic multiplier, uniformly over labels

For normalized central SU(2) convolution at β≥1 let r_j=I_(j+1)(β)/I_1(β), and let q_j be its mark f(x)=(1−x²)² against the normalized character. Use R_j=q_j−q_0 r_j−γ ∂_β r_j, γ=Cov(f,x)/Var(x) in the same aligned one-link reference, so |γ|≤C/β by the earlier moment estimate. Put J=j(j+2), Z_j=I_(j+1)(β)/β and y_j=Z_j′/Z_j. The unnormalized character coefficient before the common Boltzmann constant is proportional to Z_j, so q_j/r_j=(1−∂_β²)² Z_j/Z_j. The standard radial Bessel differential equation gives
```
Z_j″=(1+J/β²)Z_j−(3/β)Z_j′,
q_j/r_j = 15/β² + (J²+27J)/β⁴ − (10J+60)y_j/β³ .
```
The second identity follows by two differentiations of the first and exact cancellation of the constant and β⁻¹ terms, not by a bounded-j expansion.

The Bessel recurrence gives y_j=j/β+I_(j+2)/I_(j+1), so 0≤y_j≤1+j/β. For w=y_j−y_0 the radial ODE gives
```
w′+(3/β+y_j+y_0)w = J/β².
```
Integrating on [β/2,β] for β≥2 uses y_0≥c>0 there; the damped initial value |w(β/2)|≤C(1+j/β) and the forcing give |w(β)|≤C J/β² for j≥1. With β in [1,2] the direct y bound suffices, and j=0 is exact. It follows that the relative residual d_j=R_j/r_j obeys
```
d_j = (J²+27J)/β⁴ − (10J/β³)y_j − (60/β³+γ)(y_j−y_0),
|d_j| <= C β^(-2)[J/β+(J/β)²].
```
In terms of the actual midpoint electric tail coordinate H_j=J/(β+j+1), J/β≤C(H_j+H_j²) by splitting j≤β and j>β. Thus β² d_j is at most a fixed polynomial in H_j. This does not require bounded spectral multipliers before thermal weighting; raising a raw operator norm using this inequality would be incorrect.

## 2. Pay the relative multiplier at the actual midpoint

Use the physical gauge-invariant slice space, normalized product kinetic factor K, actual spatial half-action M, T=MKM, A=T/Λ, Λ=||T||. On the original finite cylinder the normalized half-step is V=K^(1/2)M/√Λ. Its polar decomposition is V=U A^(1/2) with unitary U on the physical slice space: positive kinetic eigenvalues make K injective with dense range, and M is invertible at the finite regulator. Therefore the original midpoint thermal distribution of any electric projection P_H is
```
Tr(P_H V A^(N−1) V*)/Z_N = Tr(P_H U A^N U*)/Z_N ,
Z_N=Tr A^N.
```
The positive half-kernel is the genuine [kinetic midpoint construction](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md); the unitary is only a useful relation between exact evaluations. From its one-edge strengthened **unnormalized** Wilson transfer comparison,
```
Tr(1_{H_e≥u} U A^N U*)/Z_N <= C exp(−c u).
```
Indeed sandwiching that projector yields an operator form dominated by the strengthened one-edge step with the exponential prefactor, which may be tested against the positive operator T^(N−1). The remaining trace is bounded by Z in the original normalization via pointwise domination of the strengthened kernel by the true step. No Boltzmann law for independent spatial links or changed partition function is used. Thus, for the one-edge diagonal relative multiplier D_e=d_(j_e),
```
Tr(D_e² U A^N U*)/Z_N <= C β^(-4)
```
by its polynomial bound and the original midpoint tail. All constants here are for one specified edge, independent of ambient rank and number of links. Unbounded multipliers can first be spectrally truncated in this last positivity argument. At each fixed page K^(1/2) smooths its polynomial growth, so the following actual bounded insertion can also be defined as the limit of those cutoff expressions.

## 3. Balanced same-period mass and the resolved low band

The one-edge quartic defect kernel, after subtracting its exact scalar and temporal derivative terms, is
```
E_e=M K^(1/2) D_e K^(1/2) M/Λ
   = A^(1/2) U* D_e U A^(1/2).
```
In the product expansion, other links carry their original kinetic factors: there is no square of an extensive difference I−K here. For an original even period N with balanced two-sided gaps N/2−1, the full squared same-period weight of this one-step remainder is
```
Z_N^(-1) Σ_(i,j) (λ_i λ_j)^(N/2) |(U* D_e U)_ij|²
 <= Tr(D_e² U A^N U*)/Z_N <= C β^(-4).
```
The inequality is scalar AM–GM against the two endpoint heat weights, using the Hermitian multiplier. This bypasses the magnetic leakage and finite-band rank in the earlier absolute-defect estimate. Bounding each true edge with its own same-period measure and Minkowski allows any finite deterministic signed combination with cost (Σ|w_e|)² after squaring. A volume-extensive sum does not inherit the single-edge bound without paying that cost.

For the actual staggered two-step remainder Δ_e=2(E_e A+A E_e), balanced gaps are N/2−2 and the matrix-element factor relative to the displayed balanced weight is 16cosh²(aω/2) where ω=|E_i−E_j| is the genuine physical frequency. A near-zero Bohr cutoff ω≤r thus costs at most 16cosh²(ar/2) times the same O(β⁻⁴) bound. Equal positive blank powers at both endpoints only change the fit/clock accounting and leave the comparison valid with true balanced gaps. In the four-frequency response of a compatible padded block, the lower-endpoint heat weight on ω≤c/L (L=Na) differs from balanced by at most exp(c/2), by the exact ratio exp[(N−2h)aω/2] for a block of h steps. Its nonnegative scalar kernel there is bounded by C L^7 using the absolute time-coefficient envelope, so the **selected resolved near-zero squared response** of this relative temporal remainder is at most C L^7 β^(-4)(Σ|w_e|)² before any unpaid physical multiplier. These are genuine upper estimates and make no low-frequency vanishing claim for the multiplier itself. Away from the soft band or with longer/asymmetric period growth, the unbalanced ratio must be paid rather than silently replaced by one.

## Decision

For this temporal component the magnetic sandwich no longer blocks a balanced original-period bound. The result does not pay the full signed spatial term, temporal coupling derivative term, native physically normalized multiplier, or unconditional mass regularity as the frequency window shrinks. In particular a logarithmic β⁻⁴ budget cannot by itself offset a negative power of a. Next preserve the *whole* signed source while attempting to relate its actual remaining terms to bounded relative multipliers or a direct spatial decay mechanism. No proof of the inverse moment or physical mass gap follows.

[Verification fixture](verify-wilson-temporal-quartic-rank-free-thermal-bound.mjs) executed 2,102 exact oscillator-ODE algebra/weight tests and 42 numerical radial moment evaluations, not Wilson ensemble samples. Separate internal mathematical review checked the ODE coefficients, Riccati, domain of the polar transform, the use of the original one-edge tail, and two-step clocks. No external review, production change or frozen manuscript edit.
