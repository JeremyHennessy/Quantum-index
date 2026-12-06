# The fully magnetized planar soft source at its original thermal period

December 6, 2026 UTC · Track A D1 · base `bf3759f66ec2c2ddf4a450d45d422a804c1aa1d6`. The [growing planar vacuum comparison](2026-12-05-wilson-planar-matched-quadratic-soft-source.md) found four extra powers in the spectral weight of an exact matched signed insertion. Here retain the **whole periodic time trace** at N/b→P>0, with genuinely collective modes, all common excitation energies and the Gauss-singlet projection retained. The four-power suppression survives for this particular source. This is a mesoscopic planar result, not the prescribed full stress trace.

## Sources, physical transfer and original number of steps

Use the b×b simply connected spatial plaquette grid with common Wilson coupling β on every admitted temporal and spatial face. Set N even ≥6. Write A for the exact positive transfer, Λ for its top and T=A/Λ. As in the earlier report let F be the sum of scaled magnetic deficits, and D the original one-step kernel marked by the sum of the raw scaled temporal deficits. The slice source M=F/b is instantaneous. The signed step is the exact
```text
Q=[D−(F A + A F)/2]/(bΛ).
```
If r_i are the physical vacuum-relative transfer eigenvalues, use the strictly positive difference test (g(b[-\log r_j+\log r_i])) with (g\in C_c^\infty(0,\infty)) extended by zero. The balanced M pair uses weight `r_i^(N/2) r_j^(N/2)|M_ij|²/Tr T^N`; for Q it is `r_i^((N−2)/2) r_j^((N−2)/2)|Q_ij|²/Tr T^N`. The latter uses **exactly two marked transfers and N−2 unmarked transfers**. It does not put N unmarked steps around two extra marked steps. Subtracting an exact diagonal/plateau piece is unnecessary for a test supported away from zero.

## Gaussian closed-period calculation including the common color rotation

Use the actual linearized geometry of the [rectangular transfer](2026-12-01-planar-wilson-tube-width-gap.md), not separate faces with independent curl noise. The face Laplacian eigenvalues and oscillator clocks are
```text
κ_(pq)=4−2cos(πp/(b+1))−2cos(πq/(b+1)),
ω_m=arcosh(1+κ_m/2),  r_m=e^(−ω_m),  v_m=sqrt[κ_m/(κ_m+4)].
```
Here m=(p,q) and r_m denotes a one-quantum Gaussian mode parameter, not the ordered compact transfer levels r_i. The Gaussian color vector at each m has three oscillator coordinates. The physical subspace is the simultaneous SO(3) singlet subspace, not the tensor product of singlets at each mode. Write C_m†=Σ_{c=1}^3 a_(m,c)†². This raises mode m by two while preserving the global singlet subspace. The M coefficient for this raising operator is v_m/(2b).

For Q, the marked temporal kernel in the m coordinate is the transfer times the original conditional quadratic `|y−x|²/(2κ_m)` plus a scalar from the edge curl nullspace. Endpoint subtraction contributes −(|x|²+|y|²)/4. In each color use X=√v_m(a+a†); the raising coefficient is the full initial transfer eigenvalue (including spectators) times
```text
v_m/b [(1−r_m)^2/(2κ_m) − (1+r_m²)/4]
  = −v_m(1−r_m)^2/(4b).
```
Diagonal oscillator terms commute with the energy and do not enter g. Terms from distinct modes give disjoint occupation changes even when their excitation energies coincide. Compute the trace in an occupation-resolved singlet basis to eliminate spurious cross terms. The outgoing energy minus incoming energy of the raise is 2ω_m. Squaring the Q coefficient and using the original N−2 balanced powers leaves the **initial** full weight exp(−N E_i) times r_m^(N−2); for M it leaves initial full weight times r_m^N.

Let (u_m=r_m^N). Insert the exact global color projector by averaging U(R), R∈SO(3), against Haar probability. The twisted partition at R is
```text
Z_R = ∏_m det(I−u_m R)^−1 ,     Z = ∫ Z_R dR.
```
A 3D rotation has eigenvalues 1,e^{±iθ}; these denominators are strictly positive. This is the elementary symmetric-power trace of the three color creation modes. The twisted expectation of C_m C_m† equals (2\operatorname{Tr}[(I-u_mR)^{-1}(I-u_mR^T)^{-1}]). For instance in circular color coordinates C†=(a_0†)²+2a_+† a_-†; only diagonal products survive the twisted trace. Occupation sums (sum_{n\ge0}(n+1)z^n=(1-z)^{-2}) and (sum_{n\ge0}(n+1)(n+2)z^n=2(1-z)^{-3}) give the displayed expression after normalizing. Thus the true singlet multiplier is
```text
L_m = (1/Z) ∫ Z_R · 2Tr[(I−u_m R)^−1(I−u_m R^T)^−1] dR .
```
It is positive, includes common states of arbitrary energy, and is not obtained by dropping the exterior colors.

The Gaussian M and Q positive Bohr weights are sums over m, respectively, of
```text
[v_m²/(4b²)] r_m^N L_m · g(2bω_m),
[v_m²(1−r_m)^4/(16b²)] r_m^(N−2) L_m · g(2bω_m).
```

## Growing-width limit and exact compact comparison

For m fixed put α_m=π²(p²+q²). Then b²κ_m→α_m, bω_m→√α_m and u_m→exp(−P√α_m) if N/b→P>0. Uniformly over all b and admitted modes, u_m≤exp(−cP√(p²+q²)) once N/b is bounded away from zero. The determinant products converge uniformly in rotation R by absolute summability of this majorant; the integral normalizer is positive. Let (L_m(P)) be the resulting multiplier defined by the same integral with all p,q≥1 and with (u_m=\exp(-P\sqrt{\alpha_m})). The test g sees only finitely many modes uniformly. Using v_m²∼κ_m/4 and (1−r_m)^4∼κ_m² yields
```text
b^4 W_M(g) → Σ_m (α_m/16) e^(−P√α_m) L_m(P) g(2√α_m),
b^8 W_Q(g) → Σ_m (α_m³/64) e^(−P√α_m) L_m(P) g(2√α_m).
```
There is a nonzero positive weight in the first soft band if g there is nonnegative and nonzero at that energy. The four-power difference is quantitative at the actual periodic mesoscopic clock, not only a zero-temperature selection rule.

For the compact comparison first fix b,N. The existing common tree-gauge chart gives Hilbert–Schmidt convergence of T, MT and Q to their Gaussian counterparts, on the same color-singlet space under logarithmic dilation; for the multiplier use the marked kernel MT, not a pointwise bound on M. Specifically the capped compact-to-Gaussian kernel comparison and the Gaussian endpoint envelope bound the unmarked and each marked difference in HS at fixed dimension; the complementary endpoint and tree caps have a vanishing HS contribution by the estimates in the [matched-source chart](2026-12-05-wilson-planar-matched-quadratic-soft-source.md). For the M double spectral pairing with MT the two exponents become N/2 and N/2−2, and for Q use (N−2)/2 on each. In both cases the tested functions on [0,1]² extend continuously by zero at a zero eigenvalue, and across equality because g is supported strictly away from zero. Uniform approximation by products of polynomials, acting by left/right multiplication on Hilbert–Schmidt operators, gives convergence of the pairings. The partition trace converges by telescoping trace powers, using HS on two factors and bounded norm on the rest. This gives the iterated result. It also gives the following slow **joint** regime by retaining the quantitative pointwise chart estimate and upgrading the comparison on the physical trace. On the cap the prior chart bounds the normalized kernel difference pointwise by a fixed negative power of β times the Gaussian endpoint envelope, with polynomial weights for the two marked kernels. Its HS norm divided by the Gaussian top is at most C^(b²)poly(b) for each fixed polynomial weight, from the Gaussian envelope and top lower bound in that chart. Outside the caps the stated HS cost C^(b²)poly(β,b)exp(−cβ^(1/12)) applies. Thus the difference of each of the normalized operators T, MT, Q is O(β^−c₀) in HS for some c₀>0 on b≤(log β)^(1/3), and their separate HS norms are at most β^o(1). The top normalization error is absorbed by the same estimate. These estimates are on the common color-singlet subspace.

Represent g by Fourier inversion. The balanced pairing with left/right exponents a,d becomes an integral of left T^(a+ibs) and right T^(d−ibs) multipliers on the relevant marked HS kernel, tested against that same kernel. All a,d are at least one. On [0,1] the complex power with real part a has scalar Lipschitz bound a+b|s|; the corresponding **HS** difference estimate follows in mixed eigenbases of the two compact selfadjoint transfers. Bounds in operator norm follow by domination by HS, without assuming operator-Lipschitz continuity for a general scalar Lipschitz function. Thus the pairing difference is O_g((N+b)β^−c₀+o(1)), since the Fourier transform is integrable against 1+|s|. The trace denominator telescopes with error O(Nβ^−c₀+o(1)), placing the transfer difference and one more normalized transfer in HS, and every other power in operator norm. Both denominators are at least one, and the numerators are bounded by the corresponding marked HS norms squared. These errors beat b^−8 on the stated joint regime. In particular both formulas hold for the actual compact model jointly when b→∞, b≤(log β)^(1/3) and N/b→P. This remains far short of fixed physical spatial width under logarithmic β(a).

The result retains the positive weighted spectrum at the original period for a specific compact Wilson signed pair, but the controlled spatial scale b is only mesoscopic in the four-dimensional research program. It provides no suppression beyond the Gaussian mechanism, does not identify Q with the physically normalized stress trace, and does not pay the missing inverse-5/2 moment. Do not infer a common mass threshold. The independent internal reviewer checked the finite-period distinction, exact twist formula, weights and limit order. [Exact fixture](verify-wilson-planar-original-period-signed-soft-weight.mjs) compares 198 rational generating-series coefficients with 19,635 explicit circular occupation terms for three rotations.
