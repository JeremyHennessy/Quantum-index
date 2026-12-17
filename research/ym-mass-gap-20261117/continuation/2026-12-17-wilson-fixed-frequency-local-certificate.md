# Fixed physical frequency before cooling: localized Wilson moment certificate

Track A D1. Ordered-time compact SU(2) Wilson Hamiltonian, exact parent `9530f3bea229d115e4c09e1a2e9f852643904372`. This changes the order of measurement, not the Hamiltonian or the source. It avoids needing any estimate on the **thermal inverse fifth** below the first harmonic. It does **not** bound the required physical vacuum moment.

## 1. Keep the measurement scale independent of the thermal period

Fix a positive energy resolution e before taking a cold limit. For B e≥2π let n=ceil(B e/(2π)) and b=2π n/B, so e≤b≤2e. Use the same original-period three-mode divided difference, now at modes n, 2n, 3n. Its positive commutator kernel and measured quantity are

    K_b(w)= w/[(w²+b²)(w²+4b²)(w²+9b²)],
    D_{B,b}=∫_{w>0} K_b(w) μ_B(dw).

This follows from the same partial fractions as modes 1,2,3: their coefficients after the common b^-4 are 1/24, −1/15, 1/40. Their sum is zero; any frequency-independent contact cancels. True stationary pairs have no sine transform and are not introduced. Here μ_B is the original equilibrium commutator measure of the **complete** ordered-time homogeneous mark. At rest its off-diagonal is the sum of the bounded gauge-invariant magnetic site marks 2gW_x/√V, since the difference is a multiple of H (and any scalar subtraction). This replacement is exact for all strictly positive physical differences, including between excited levels; it is not a magnetic approximation of the moving source. Include any common physical source normalization in the local norm M.

The original response at modes 1,2,3 would change resolution with B; this argument does not compare the unmeasured subharmonics of that experiment to its readout. Instead there is a gap-free **additive local comparison at fixed resolution**.

## 2. Causal-ball comparison without common-energy denominators

Write the normalized imaginary commutator as C_ρ(t)=∫ sin(wt) μ_ρ(dw) at homogeneous momentum. A sign convention for the time evolution may reverse the raw commutator and is fixed by this identity. The sine integral gives the exact real-time representation

    D_{ρ,b}= b^-4 ∫_0^∞ H(bt) C_ρ(t) dt,
    H(z)=e^-z(1−e^-z)(5−3e^-z)/120.

The factorization is exact and 0≤H(z)≤e^-z/24. This time weight is not an assumption that C_ρ(t) is positive. All excited-to-excited pairs enter unsplit and without an inverse-frequency amplification at zero, where K_b(w)=O(w b^-6).

Let δ_R be the Gibbs-to-vacuum trace-norm discrepancy on the link ball of radius R about a fixed source stencil. Use invariant finite-volume states (normalized ground-space projection if needed), restricted as states of the kinematic link algebra; no Gauss-space tensor factorization is used. For fixed regulator and stencil, v>0 a Lieb–Robinson velocity in the chosen energy units, the following holds for R large enough compared to the stencil:

    |D_{B,b}−D_{0,b}|
      ≤ C M² b^-5 [
        (1+v/b)^3 δ_R
        +(1+R)^3 exp(−cR)
        +(1+v/b)^3 exp(−bR/(8v)) ].

For the exact Wilson K+bounded finite-range magnetic dynamics use the interaction-picture locality estimate with unbounded onsite Casimirs ([Nachtergaele–Sims](https://arxiv.org/abs/1410.8174), [Nachtergaele–Sims–Young](https://arxiv.org/abs/1810.02428)), exactly in the kinematic algebra as in the [prior local shell comparison](2026-12-16-wilson-local-commutator-vacuum-comparison.md). Translation invariance cancels the normalization volume, giving a sum over relative displacements in the commutator. Its sum of operator norms is at most CM²(1+v t)^3 by summing the exponential cone exterior and using the trivial bound inside. Up to t=R/(4v), discard terms outside R/2 and localize the evolved mark in B_R. The sum of these errors is CM²(1+R)^3 e^-cR; comparing the remaining operator between states costs CM²(1+v t)^3 δ_R and the already paid localization error. Beyond R/(4v) use the full commutator norm sum. Insert H≤e^-z/24, set z=bt, and use e^-z=e^-z/2 e^-z/2 with the last factor evaluated at the tail boundary. Constants are independent of volume at fixed regulator. This yields exponential time truncation, rather than the Schwartz tail of the prior compact frequency bump. The same proof permits a trace norm restricted to the algebra of the supported commutators when that restriction is justified.

Consequently for the unchanged rest vacuum, w≥e implies K_b(w)≥w^-5/3145; 3145=(1+4)(1+16)(1+36). Thus its integrated inverse fifth on [e,1] is at most 3145 times the measured D_{B,b} plus 3145 times the displayed additive error. If the exact vacuum fixed-b response is available first, D_{0,b} increases pointwise to the inverse fifth as b decreases to zero, by positive spectral integration. This is a quantitative route for making the required sequence of bounds on the same physical mark, not permission to interchange continuum, spatial volume, B and e. Continuum physical units, source convergence and the allowed order still have to be established independently. Neither keeping δ_R small at a microscopic radius nor multiplying a raw error by a diverging normalization pays this estimate.

## 3. Adverse controls and decision

* The actual [E=48 Wilson subharmonic](2026-12-17-wilson-subharmonic-thermal-debit.md) still has the inverse-fifth debit proved there. At fixed B and fixed readout resolution, its **measured contribution** is order g^6 as g→0 (source squared g^4, Gibbs difference g, kernel g). There is no step asserting its inverse moment is small. The vacuum claim depends on the comparison of original states, not on bounding all thermal inverse energies.
* Exactly decoupled gapped spectators do not change the source commutator or the restricted comparison; the estimate never needs the full box heat trace. Coupled exterior neutral information cannot be dropped from δ_R or its restricted-algebra substitute.
* The logarithmically gapless scalar comparator with density w^4/log(1/w) gives a divergent vacuum truncated integral as e decreases, and so cannot satisfy a uniform bound in this certificate even if all state errors vanish. Maxwell magnetic-scalar readout also fails the needed uniformity. No assertion is made about a hidden state orthogonal to the scalar mark, nor about the Maxwell conformal trace. No unconditional low-energy bound follows.
* The estimate pays one procedural cost: it is no longer necessary to bound the thermal inverse moment at frequencies below the measured window. The unpaid input is a Wilson-specific, physically normalized bound on D_{B,b} uniform as e falls and an actual local comparison debit controlled on scales R≳v/e. Those inputs must retain correlated exterior means. This is a different mechanism from cooling and integrating all thermal subharmonics, and does not settle the mass gap or existence.

[Reproducible scalar checks](verify-wilson-fixed-frequency-local-certificate-2026-12-17.mjs) verify the partial fractions, exact filter inequalities, positive time-kernel factorization and suppression of the calibrated adverse thermal line (9,407 checks). They do not establish physical-state closeness.
