# A true low-energy Wilson band barely varies on a dense two-slice coherent orbit

2026-12-02 UTC. This is a physical transfer estimate for the original isotropic Wilson coupling. It strengthens the [earlier paid L⁴ innovation bound](2026-12-02-thermal-scale-wilson-transfer-innovation.md) to an operator-norm statement on **all** states in a specified actual low physical band, with arbitrarily many coherently rotated links. It is a finite-spatial-regulator stationary result, not a substitution for the original ordered all-thermal trace.

## Actual stationary Wilson law and the left-over exterior

Let T be the genuine gauge-invariant Wilson transfer at fixed finite compatible transverse volume, Λ its top eigenvalue and Ω its positive normalized top state. Let K=T/Λ and Π_u=1_[e^(−u),1](K). For ψ in this band set f=ψ/Ω and use the actual stationary Wilson path law with marginal Ω² Haar. At endpoints l original steps apart, the ground transform gives
```
E |f(U_i)−f(U_(i+l))|² ≤ 2l u ||ψ||².
```
This is by spectral calculus, since 1−e^(−lE)≤lE on dimensionless energy E≤u. It holds for complex signed wavefunctions as well. Sample four successive slices U_−1,U_0,U_1,U_2 with the actual temporal links. Their raw path probability integrates to the usual T kernels and has Ω factors only at the exterior endpoints.

Pick the same m spaced live spatial links in each of the two central slices so a spatial face contains at most one. Use an inactive rooted tree and retain all inactive spatial links, all temporal links, both full endpoint slices, and all relative records in U_0,U_1. The latter write the active rooted links as x Z_e or y Z'_e. Denote this exterior by H. Haar reference leaves x,y independent quaternion Haar under fixed H, by the same translations as in the [actual coherent rotor construction](2026-12-02-actual-coherent-magnetic-rotor-slab-contraction.md). In the actual conditional law their joint exponent is
```
β Φ(x,y),       Φ(x,y)=S·x+B·y+xᵀ A y.
```
Each rotor has 5m exterior faces (four spatial and one temporal per live link), whose coefficients are units; |S|,|B|≤5m. The m temporal faces between the live slices are the only bilinear interactions; ||A||≤m. A good exterior H_g has |S|,|B|≥4m. Its complement forces the sum of one set of 5m external face prices to be at least m, regardless of x,y.

## Uniform exact conditional caps, not an ambient approximation

On H_g let (x₀,y₀) maximize Φ. Each coordinate equals the unit direction of its field, of length b_x=|S+A y₀|≥3m and b_y=|B+Aᵀx₀|≥3m. On the whole product sphere the exact difference is
```
Φ(x₀,y₀)−Φ(x,y) =
 (b_x/2)|x−x₀|²+(b_y/2)|y−y₀|²−(x−x₀)ᵀ A(y−y₀).
```
It lies between c m and C m times the sum of squared chords and implies uniqueness of the maximizer. Thus the exact conditional law has cap escape probability ≤C exp(−c L) for its product caps C_L of chord radius sqrt(L/(βm)), uniformly in H_g. For example compare a lower normalization by the two Haar caps at radius c/sqrt(βm), and upper tails by the two quadratic chord integrals after reserving half the exponent. If the cutoff radius exceeds the sphere diameter the bad probability is zero. No smallness of individual exterior noises is needed.

In the capped law the log cross ratio of the interaction, for x,x' in its cap and y,y' in its cap, is at most βm times the product of diameters, ≤C L. The unary factors cancel. Hence every conditional x row given y dominates exp(−C L) times the capped x marginal: compare any two normalized rows pointwise and average over one y. By the minimum-over-constants formula for variance, this yields the capped conditional variance comparison with factor exp(C L), without guessing a cap covariance sign.

## Pay the variance remainder uniformly on the physical band

Use the two-copy variance within each H fiber. The piece with both records in C_L is bounded using the preceding capped inequality and conditional total variance. It costs
```
C exp(C L) E Var(f(U_0)|H,U_1)
 ≤ C exp(C L) u ||ψ||²,
```
because f(U_1) is an admissible predictor and is separated from U_0 by one actual step. The two-copy complement is bounded by a constant times the sum of E[|f(U_0)|² 1_bad] and E[|f(U_0)|² Pr(bad|H)], where bad includes H_g^c or cap escape.

For good-exterior cap escape use that H contains the full beginning slice: E[|f(U_−1)|² 1_(H_g and escape)]≤C exp(−c L)||ψ||² by conditioning. Move the squared weight from U_−1 to U_0 using |x|²≤2|y|²+2|x−y|² and the one-step physical band estimate. Its paired-replica term uses the same uniform conditional escape probability on H_g.

For exterior failure use the [actual short-slab rare-event operator](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) between U_−1 and U_2, normalized by Λ³. Either forced price sum of 5m distinct faces pays operator norm ≤C exp(−c βm) at sufficiently large β, including endpoint weights if present. This uses the actual slab geometry, not an upper on a density at one exterior. For any event with nonnegative kernel B_E on that slab,
```
E[|f(U_−1)|² 1_E]
 ≤ 2 ⟨|ψ|,B_E |ψ|⟩ + E|f(U_−1)−f(U_2)|².
```
It follows from |x|²≤2|xy|+|x−y|² along the actual stationary path. The first term is paid by the kernel norm; |ψ| does not need to be in the band. The last term costs ≤6u||ψ||². Shift to U_0 once more as above. This pays both the H_g^c pieces. There is no L⁴ assumption, no coincident physical stress variance bound, and no union loss growing with m.

Combining these estimates gives, for all L≥1 and fixed compatible geometry at sufficiently weak coupling,
```
|| f(U_0)−E[f(U_0)|H] ||²_(path)
 ≤ C [e^(C L) u + e^(−c L) + e^(−c βm)] ||ψ||².
```
Constants are independent of number m of selected spaced links, cutoff and compatible transverse volume. In particular with u=a E_phys and logarithmic β, selecting L a small multiple of log(1/a) gives a positive power of the mesh error, even for dense coherent bundles crossing a fixed transverse physical region.

## The exact source interpretation

Let I embed a slice vector by Iψ=f(U_0) into this path L². For any paid L² path observable J with E[J|H]=0, duality bounds the norm ||Π_u I* J|| by the square root of the displayed factor times ||J||₂. Thus this specific actual coherent innovation is uniformly almost invisible to every low physical state, not merely to a chosen spatial trial. It neither bounds the H-measurable part nor assumes the full pinned trace has a paid coincident L² norm. The stationary law is taken at fixed spatial regulator, not identified with the selected finite-period trace; excited-to-excited near-degenerate thermal pairs are not estimated. This is not a gauge-invariant single-slice compression by a spatial-only heat bath, and does not imply any stronger physical inverse moment, decay or mass gap.

Independent internal review verified the true two-slice conditional law, uniform cap estimate, and endpoint weighting by the actual transfer Dirichlet form. [5,240 finite checks](2026-12-02-verify-low-band-coherent-innovation.mjs) support the conditional quadratic and endpoint algebra, not physical clustering.
