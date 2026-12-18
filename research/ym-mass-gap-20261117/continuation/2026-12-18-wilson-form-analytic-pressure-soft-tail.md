# Uniform complex Wilson-form pressure cannot pay the infrared inverse fifth

December 18, 2026 UTC · Track A / D1 negative control. The [previous coupling-susceptibility control](2026-12-17-wilson-fixed-period-coupling-susceptibility.md) had a curvature spike at the prescribed coupling. Could a **uniform complex neighborhood with all pressure derivatives bounded**, while retaining H''=H, locality, the physical rest source H'/√V and a true first-moment floor, eliminate the obstruction? No. Below the pressure is uniformly analytic at the same real coupling, all strictly subcritical inverse moments are uniformly bounded, and the critical inverse fifth still diverges. This is a finite-spin comparator, not a Wilson gaplessness result.

At each spatial site take species j=0,…,M, all independent. Put ε_j=2^(−j), θ_0=1, θ_j=ε_j^(3/2)/√j for j≥1. Write the positive single-species matrices
    T_j(x)=(ε_j/2)e^(−x)(2I+σ_x+θ_j σ_z),
    V_j(x)=(ε_j/2)e^x(2I+σ_x−θ_j σ_z),
    H_j=T_j+V_j.
The unscaled constituents are positive since θ_j≤1 and their smallest eigenvalue in the parentheses is at least 2−√2. The interacting-in-matrix two constituents need not commute, while distinct species/sites do. For their lattice sum H, the exact original-form identities H'=V−T and H''=H hold. Use S=H'/√V where V in this denominator denotes the number of spatial sites. The product-state comparison is exactly translation invariant, can be put on the cubic lattice with on-site scalars, has zero commutator propagation between different sites, and needs no nonlocal operator or rescaling of the frequency clock. Uniform operator energy per site follows from Σε_j≤2 on bounded real coupling intervals.

## Uniform complex analyticity at the same unaveraged coupling

The exact eigenvalue branches are
    E_{±,j}(z)=ε_j[2 cosh z ± R_j(z)],
    R_j(z)=sqrt(cosh²z+θ_j² sinh²z),   R_j(0)=1.
On a sufficiently small fixed complex disk |z|<r, every R_j is analytic with |R_j−1|≤1/8: the radicand is 1+(1+θ_j²)sinh²z. The ground-energy density, or the finite-period pressure after subtracting its value at z=0, is an analytic sum of species contributions bounded by CΣε_j. To check the thermal term for **all** β>0, factor out e^(−β E_−) and use the analytic branch of log(1+e^(−2βε_j R_j)) real at z=0. On the disk |w−1|≤1/8 the modulus of
    [∂_w log(1+exp(−2βε_j w))]/β
    = |−2ε_j/(1+exp(2βε_j w))|
is ≤C ε_j. If βε_j≥1 the exponential modulus is ≥exp(7/4); if βε_j≤1 then its argument is within 1/4, so the real part of the denominator is at least 1. Integrate from w=1 to R_j. The only optionally subtracted term is the pressure's value at z=0; the entropy-subtracted pressure is also uniformly bounded on the disk, since the subtraction at z=0 is then bounded in absolute value by CΣε_j. No bound on the unsubtracted pressure uniformly in M at fixed period is claimed: indeed each extremely soft species contributes entropy. Cauchy on a smaller disk gives a uniform bound of every positive coupling derivative, at vacuum or thermal period, independent of M, β and spatial volume. Thus there is no pressure curvature spike at all, much less shrinking analyticity radius.

## Exact original-source spectrum and falsification

At x=0, H_j=ε_j(2I+σ_x), H'_j=−ε_j θ_j σ_z. The only single-species excitation created from the product vacuum has frequency 2ε_j and squared matrix element ε_j²θ_j². Distinct excited species and sites give orthogonal vectors even at coincident frequencies; normalization by √V cancels the number of sites exactly. The vacuum spectral measure is
    ν_M=δ_2 + Σ_(j=1)^M (ε_j^5/j) δ_(2ε_j).
The first and third moments have strictly positive floors from the unchanged hard species and uniform upper bounds. Every inverse moment of order a<5 is bounded uniformly in M by the convergent geometric series 2^(−a) Σ_j 2^(−(5−a)j)/j, including the uncapped inverse first, with no need for coupling averaging. But the inverse fifth on (0,1] is exactly 2^(−5) Σ_(j=1)^M 1/j. At finite temperature the unchanged dissipative weight of each line is multiplied by tanh(βε_j); the divergence in the cold limiting family is retained, and no common-state truncation was used to compute these lines. For each finite M the lattice comparison itself is genuinely gapped, but those gaps collapse in the family. Taking M→∞ is work on a comparator, **not** an asserted continuum field.

Therefore a joint proof using just the exact Wilson-form coupling identities, uniform analyticity of the pressure derivatives, finite propagation, subcritical spectral moments and ordinary source floors cannot close D1. Any additional step at the borderline must be genuinely source-specific: a summable attenuation of the coefficient 1/j or a physical mechanism removing the displayed light weight. This is a pivot away from pressure analyticity alone, not a claim against a stronger constructive Wilson input or a gap in Yang–Mills.

[Arithmetic fixture](verify-analytic-pressure-circuit-controls-2026-12-18.mjs) checks the moment scaling and companion circuit ranks, not the Wilson spectrum.
