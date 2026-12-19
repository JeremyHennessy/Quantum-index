# A no-plateau Wilson interface test, and exact finite-anchor sign reversal

December 19 UTC · Track A C/D1 · actual compact Wilson vacuum at the original step, with a separate exact Maxwell falsification. Comparing a scalar-coupling insertion of duration n to one of duration 2n cancels the unknown interface plateau and gives a positive, quantitatively local-in-frequency test for the unchanged source. The same comparison with a finite exterior anchor can have **the opposite sign**, even when the two regional transfer operators have exactly the same spectrum and all uniform pressure derivatives vanish. Do not replace the exterior vacuum limit by a finite anchor without an independent source-weighted estimate.

## 1. Use an inhomogeneous product of the actual compact transfer

Fix a finite spatial Wilson regulator and native physical time step h. Let T_s be the original Gauss-space transfer with its usual spatial half weights, but with spatial and temporal couplings scaled together by exp(−s), and write Π_s for its normalized vacuum projector, λ_s for the top eigenvalue, and A_s=T_s/λ_s. This direction generates the scalar (sum of the Euclidean mark terms), **not** the clock direction. An s-dependent scalar kinetic normalization leaves the normalized transfer and all off-diagonal statements unchanged. For the fixed compact regulator the positive transfer kernel is positivity improving; its simple vacuum, top eigenvalue, and normalized projector are real analytic near s=0 by the isolated-eigenvalue resolvent contour. No uniform complex radius or uniform spectral gap is invoked.

Define the actual one-block overlap by an outer-trace limit,

    Z_s(n) = lim_(m→∞) Tr(A_0^m A_s^n)/Tr(A_0^(m+n))
           = <Ω_0, A_s^n Ω_0>.

The finite-box trace limit follows from positivity, trace class at one step and the isolated simple top at that regulator. Keep it before any spatial thermodynamic limit; no high-temperature or uniform-volume approximation is made. Allow s of either small sign. Since 0≤A_s≤1, Z_s(n)≥Z_s(2n)>0. The intensive log contrast F_s(n)=V⁻¹ log[Z_s(n)/Z_s(2n)] is nonnegative. It does not require measuring <Ω_0,Π_s Ω_0> independently; that is the common static plateau.

In the exact orthogonal split, put v_s=(1−Π_s)Ω_0 and d=∂_s Ω_s at zero in the phase convention <Ω_0,d>=0. Then v_s=−s d+O(s²), and

    Z_s(n) = <Ω_0,Π_sΩ_0> + <v_s,A_s^n v_s>,
    (1/2) ∂_s² F_s(n)|_0 = V⁻¹ <d,(A_0^n−A_0^(2n))d>.

This derivation never differentiates a excited eigenvector or interchanges a derivative with the outer-trace limit. At fixed regulator one first identifies the limit with the displayed vacuum inner product. Its Taylor identity uses the norm-continuity of A_s and the exact projection; degeneracies in the excited spectrum are harmless.

Write r=e^(−hω)=λ_b/λ_0 for a positive physical vacuum transition and D=T'_0. The normalized midpoint derivative coefficient is M_(b0)=(1+r)D_(b0)/(2r λ_0√V). The eigenvector equation gives d_b/√V=M_(b0)/sinh(hω) exactly. The original middle-slice scalar J differs from M by the magnetic correction −(k/2)(cosh(hω)−1) W_(b0)/√V: the change from two outer half weights to the true middle weight is the same [double commutator](2026-12-19-wilson-boundary-clock-subtraction.md) for the common scalar and clock directions, since their spatial derivatives have the same sign. Keep this term; it is not another adjustable clock. From 1−e^(−tω) and e^(−tω) being bounded below on tω∈[1,2], t=nh, and sinh(hω)≤C hω on hω≤1, for any real multiplicative physical calibration Q_h one obtains the useful upper bound

    ν_(Q_h M)([1/t,2/t]) ≤ C t^(−2) B_h(t),
    B_h(t) = h² Q_h² lim_(s→0) F_s(n)/s²,  t≥2h.

Consequently a bound sup_(0<|s|≤s₀) h² Q_h² F_s(n)/s² ≤C t^(−3−δ) (or a summable dyadic improvement over t⁻³), uniform along the stated physical limit, would pay the inverse-fifth soft sum for this component. The estimate uses the unchanged scalar, physical normalization, actual consecutive transfer powers and only the **difference** of two experimentally accessible domain lengths, not a subtraction of an estimated plateau. For the true J the correction contributes at most C (Q_h k)² h⁴ times the inverse-first W/√V budget on hω≤1, by squaring the exact ω² bound and the triangle inequality in the weighted norm. An interacting estimate for B_h and a physically uniform correction budget remain unproved. This is a sufficient quantitative test, not an inference from the existence of a bulk susceptibility and not a finite-temperature comparison.

## 2. Static data can be exactly constant while the interface is critical

Use the real transverse nonzero oscillator modes of lattice Maxwell, in the same fixed h Gaussian transfer and at the same original clock as the [calibrated scalar control](2026-12-19-maxwell-scalar-clock-shell-obstruction.md). At one mode of bare frequency w, let T_z=e^(−hz w²q²/4)e^(−hp²/(2z))e^(−hz w²q²/4), z>0. The normalized heat kernel retains its z-dependent prefactor. Its Mehler width is α_z=z w√(1+h²w²/4); the eigenvalue ratio r=e^(−γ), γ=2asinh(hw/2), is independent of z. In fact dilation carries T_1 unitarily to T_z. Hence **every** finite-period homogeneous partition function is exactly constant under this common action change, at any finite volume, all derivatives included.

Let u=mγ and v=nγ, and set z=exp(s), whose sign choice does not affect the contrast. The original mixed-period normalized trace ratio is

    R_s(m,n) = Tr(T_1^m T_z^n)/Tr(T_1^(m+n))
             = [1+(cosh s−1)L(u,v)]^(−1/2),
    L(u,v) = sinh(u)sinh(v)/(cosh(u+v)−1)
           = 1/2 − (cosh(u−v)−1)/(2(cosh(u+v)−1)).

To derive it, multiply the two Mehler kernels, integrate the two shared endpoints, and divide by the unperturbed Trace(T_1^(m+n)). The two-variable Gaussian determinant is
    α_1²+α_z²+2α_1α_z(coth u coth v−csch u csch v);
the prefactor product is √(α_1α_z/(sinh u sinh v)), and the trace has the determinant's inverse square root. All zero-point factors cancel; no occupation is discarded. [Mehler's formula](https://dlmf.nist.gov/18.18.E28) supplies the Gaussian convention. The same expression results if both transfers are first normalized by their common top eigenvalue. In the genuine cold anchor u→∞, L→(1−r^(2n))/2. Thus the exact vacuum log contrast per mode is bounded above and below, with constants depending only on a bounded s-range, by (cosh s−1)(r^(2n)−r^(4n)). On taking spatial volume large at fixed mesh and h, the low-frequency phase space is w²dw. Therefore, as t=nh→∞, the per-volume cold log contrast is Θ((cosh s−1)t⁻³), uniform for bounded nonzero s. For a lower bound integrate one annulus w≈1/t; for an upper use γ/h≈w near zero and exponential suppression on the rest of the fixed spatial band. This is exactly the borderline in §1, not an extra power. Any overall h² physical source convention changes the finite-regulator prefactor but not the t-power; no fixed-physical mesh comparison is made. In a separate fixed-mesh extensive oscillator model with a uniform positive frequency minimum, the same connected contrast decays exponentially per volume without requiring the global heat trace to be small.

## 3. Finite outer anchors can reverse the sign

Use the **same** finite exterior m for both lengths. At m=n one has L(u,u)=1/2, while

    L(u,2u) = 1/2 − (cosh u−1)/(2(cosh 3u−1)) < 1/2.

For every mode with u>0 and every real s≠0, log[R_s(n,n)/R_s(n,2n)] is strictly negative, although the true cold-anchor contrast is strictly positive. This is a statement about the original exact mixed positive traces with all occupations and with vacuum normalization fixed, not a change of source or a signed contact convention. On a fixed positive annulus u≈1 the last quotient is bounded away from zero. At small u it tends to 1/18, and at large u it decays exponentially. Consequently the negative intensive contrast has magnitude Θ((cosh s−1)t⁻³), the very order of the positive vacuum test. The sign survives both weak amplitude and arbitrarily large t with the chosen ratio m/n=1. Thus even an apparently long outer collar need not implement the required vacuum-first comparison at the target soft frequencies. This does not exclude a *proved source-specific* cold approximation or assert the same sign in interacting Wilson.

The [exact arithmetic replay](verify-wilson-two-domain-interface-2026-12-19.mjs) checks the determinant, normalization, positive spectral difference and sign reversal over 25,536 rational cases. The analytic cold proof and the independent Gaussian finite-anchor calculation are the controlling derivations. The missing decision is still genuinely interacting: either bound the original compact Wilson two-domain contrast by a summably improved physical envelope while preserving the source normalization and controlling the exterior anchor, or abandon the interface strategy as a route to D1. Neither critical Maxwell, logarithmically soft spectra, hidden states nor the complete ambient neutral contribution has been excluded. No mass gap or priority claim.
