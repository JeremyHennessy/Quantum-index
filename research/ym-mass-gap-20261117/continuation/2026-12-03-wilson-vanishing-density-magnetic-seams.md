# Zero-density spatial seams can leave a compact Wilson regulator with no finite-energy excitations

December 3, 2026. This advances the [full-strength edge-disjoint control](2026-12-03-strong-spatial-wilson-tiles-heat-trace.md) to growing regions of genuinely link-sharing magnetic interactions. Every temporal face is kept, every retained spatial face has the full coupling, and all Gauss constraints are exact. The omitted spatial face fraction tends to zero. Nevertheless the vacuum-relative spectrum of this *modified* regulator has a diverging physical first excitation, and the physical-period heat trace tends to one. The omitted plaquettes are complete seams: density alone neither compares the normalized spectrum to the unmodified model nor proves anything about its continuum.

## Exact block geometry and vacuum

Take the spatial torus of side L, V=L³. Split each cyclic direction into k=floor(L/b) contiguous vertex intervals of integer widths b through 2b−1 (L≥2b; put the final remainder into the last interval). Keep every spatial plaquette whose four vertices lie in one of the resulting rectangular boxes. All other spatial plaquettes have zero coupling; every temporal link factor is unchanged. An axis has exactly k crossing bonds. Hence the number of retained faces is 3 L (L−k)² and the omitted fraction is 2k/L−(k/L)²≤2/b. There are no shared internal links between vertex boxes; the temporal factors on links crossing boxes remain single-link blocks. No disconnected spatial geometry or removal of Gauss constraints is required. [620 exact geometry checks](verify-wilson-vanishing-density-magnetic-seams.mjs) confirm the counts and inequality.

The pre-Gauss transfer factors into actual compact open-box Wilson transfers and single-link factors. Each factor has a unique strictly positive vacuum invariant under its vertex gauge actions. Consequently even the global Gauss projection, which ties the crossing links to the internal boxes at vertices, retains the product vacuum. Its largest eigenvalue is exactly the unprojected one. The physical heat trace is bounded by the unrestricted product heat trace with that same ground normalization.

## Fixed b, then a single growing b on the reference clock

For each fixed b there are finitely many allowed open rectangular shapes. The [fixed-box rooted Hilbert–Schmidt Gaussian theorem](2026-12-03-actual-open-two-cube-neutral-gluing.md) applies separately to each one, with all its internal magnetic interactions at temporal strength. The box is contractible; the curl quadratic form is positive on the transverse cotree coordinates. Its gauge-invariant normalized nonvacuum ratios stay strictly below one, with a constant allowed to depend on that shape. In probability-normalized temporal conventions the factor β^(−3E/2) in the unnormalized rooted kernel is canceled by the E individual link normalization constants, since each unnormalized link integral is comparable to β^(−3/2) with a positive limiting constant after scaling. Thus each box top stays bounded below for each fixed shape. The positive invariant Mehler limit and the kernel domination are used only at that fixed shape.

For the unprojected complement, any state with at least one locally nontrivial Gauss isotype lies in the corresponding invariant block of the transfer. The [orbit estimate](2026-12-03-strong-spatial-wilson-tiles-heat-trace.md) has d_v≤6 and thus controls every such block by the normalized ratio r_1(6β)≤1−c/(1+β), with c absolute. For sufficiently large β depending on b, the true all-vertex-invariant nonvacuum spectrum also lies below 1−c/(1+β), since its fixed-b limiting gaps are positive. Hence each box, and each crossing single link, satisfies that common ratio bound. The squared normalized Hilbert–Schmidt norm is at most C_b (1+β)^p_b, with finite constants for each fixed b, by product one-link HS bounds and the lower bound on its top. Therefore on the exact physical space, when β≥β_b,
```
log Z_b(N) ≤ C_b V (1+β)^p_b exp[−c(N−2)/(1+β)],    N≥2.
```

For a fixed positive physical spatial side, with V≤C_ℓ a^(−3), take β(a)→∞ with β(a)=O(log(1/a)). For each b choose a threshold a_b≤b^−2, strictly decreasing toward zero, such that all finer declared pages have L≥2b, β≥β_b and
```
log max(1,C_b V (1+β)^p_b) ≤ c/[4ab(1+β)] .
```
This exists for fixed b by the polynomial upper costs. Take b(a) as the largest attained threshold index; it tends to infinity while a b(a) tends to zero. At every fixed positive compatible period τ (N≈τ/a), eventually τ≥1/b and substitution into the bound gives Z_(b(a))(N)−1≤C exp[−c' τ/(a(1+β))] for an absolute c'>0. The normalized product excitation ratio remains ≤1−c/(1+β) and restricting to the global Gauss space can only decrease it. Thus the physical excitation energy lower bound is at least c/[a(1+β)]→∞. This is a diagonal selection, not a uniform Gaussian estimate on growing boxes at arbitrary β. It asserts no effective rate for b(a).

## Separated polynomially bounded signed sources on the modified regulator

The same regulator has a useful sharp scope control. Consider any bare gauge-invariant signed packet confined to a time slab of d steps with raw essential sup M. Its vacuum-normalized insertion kernel is pointwise dominated in absolute value by M A^d, where A=T/Λ and the same actual positive slab kernels are used; hence its operator norm is at most M. For two such packets B_1,B_2 with genuine positive physical blanks g a,h a, the two-source numerator is Tr(B_1 A^g B_2 A^h). Let P be the actual Perron projection. Replacing one blank at a time by P gives
```
|Tr(B_1 A^g B_2 A^h)−Tr(B_1 P B_2 P)|
 ≤ M_1 M_2 [ ||A^g−P|| Tr A^h + ||A^h−P|| ] .
```
The traces of the fixed blanks tend to 1, and their vacuum-complement norms decay exponentially at the proved physical rate. The same rank-one comparison for each one-source trace, together with the actual Z_N denominator, makes every such connected response tend to zero faster than any power of a when M_1,M_2 are polynomially bounded in 1/a. This states a condition on the full bare insertion; no uniform supremum claim is made for arbitrary high-depth native blocked observables. Centering never substitutes the modified vacuum for the full Wilson vacuum.

## Why the zero-density comparison is not enough

In the two regulators the bare log weights differ by at most 2β N times the number of omitted spatial faces. In particular the pressure difference divided by β N V tends to zero; this is only an extensive, leading-size comparison. Relative heat trace and physically normalized signed observables are sensitive to the deleted seams, which separate finite magnetic blocks at physical spacing O(a b(a))→0. The diagonal result does not bound the physical effect of returning those faces. It shows that retaining a fraction tending to one of the full-strength Wilson faces, and controlling all local finite-box spectral data, does not by itself supply the needed physical-scale gluing estimate. The model presented here is neither the original isotropic action nor a counterexample to its mass gap.

Independent internal review checked the kernel normalization, finite-box dependence, vertex-charge complement, diagonal criteria and actual vacuum comparison. No new interacting absolute low weight, ambient neutral covariance bound, missing stress-trace moment or physical threshold for the filled theory is claimed.
