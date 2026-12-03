# Central Wilson insertions need a buffered operator bound or a partition ratio

2026-12-02 UTC. This tests why the new [remote signed noise result](2026-12-02-signed-physical-source-heat-floor-arbitrary-depth.md) cannot be moved between the two normalized physical trace packets merely by keeping its pointwise noise error small. It gives an exact finite-regulator central criterion and a transfer countercontrol, not a Wilson counterexample.

## Exact signed central pairing in the actual Wilson law

Use the [positive bare Wilson spatial transfer](2026-12-02-spatial-trace-transfer-commutator.md) T on full transverse cut data; it is pointwise positive, positive as an operator, and Hilbert–Schmidt at a fixed regulator. Rescale it to operator norm one; every slab insertion uses the same scalar rescaling per step. Use mesh units for the lengths, with total periodic length P and symmetric middle slab [-s,s] of 2s time steps. Put the two reflected signed trace supports strictly in the two remaining arms, each of length L=P/2−s with their common far cut at the antipodal seam. Each arm contains the full relevant packet or signed sum of translated packets. Let N be its signed insertion kernel from the far cut to the near edge of the middle slab, with the other arm using N* by reflection. These are the same physically normalized bare sources, not an assumption about their amplitude.

A bounded localized real multiplier V supported in that middle slab defines its slab kernel K_V (unconditioned, integrate the middle interiors and split boundary half weights as usual). This may be the bare-field function left by integrating the difference of two local downstream seed responses, provided their entire native ancestry lies in the middle slab. With Z_t=Tr T^t the central signed measurement is exactly

    E[F θF V] = Tr(N* K_V N)/Z_P.

If |V|≤ε then |K_V(x,y)|≤ε T^(2s)(x,y) pointwise. Testing against the absolute values of two vectors, and then using the norm-one transfer, gives ||K_V||≤ε. In particular

    |E[F θF V]| ≤ ε ||N||_HS²/Z_P
       = ε [Z_(P−2s)/Z_P] [||N||_HS²/Z_(P−2s)].

The last bracket is a true separated reflected norm on a shorter **single-axis** periodic lattice obtained by excising the middle slab. This operation preserves the transverse data, short-arm insertion and original coupling; it is not changing the page and rerunning its shooting or normalization. Its normalized relation to the prescribed native pages or a uniform partition ratio has not been proved. The ratio in this formula must not be set to one by selecting a fixed-regulator vacuum before the physical limits.

## Same-period issue and exact countercontrol

The complete same-period balanced norm, with the source untouched and V=1, is

    M₂ = ||T^s N||_HS²/Z_P.

To pay the central edit by this already-qualified norm, one sufficient condition is the **buffered** factorization K_V=T^s B T^s with ||B||≤ε (or a correspondingly priced bounded form on the range). This means domination after charging both buffers; do not formally invert possible gauge-null eigenvalues. Then |E[F θF V]|≤ε M₂, without a shortened-period factor and without knowing the original cutoff supremum of F. At slab width zero a cut-only multiplication obeys this norm result directly.

The entrywise domination alone does not imply that stronger buffer comparison. Take a two-state symmetric strictly positive transfer with T^(2s)=Π_even+λΠ_odd, 0<λ<1, and D=diag(1,−1). This is a positive continuous-time semigroup at time 2s. Use the bounded reflection-even endpoint insertion V(x,y)=εσ(x)σ(y) with σ=±1. Its exact kernel is K_V=ε D T^(2s) D=ε(λΠ_even+Π_odd). Choosing N supported on the odd subspace, for example a scalar multiple of Π_odd, gives |Tr(N* K_V N)|/||T^s N||_HS²=ε/λ. Such an N can also be placed away from the two boundaries at finite times by putting the odd projection inside the buffers: an insertion kernel B can be realized by weighting its two endpoint states by B(x,y)/T^w(x,y) on an inner subslab of length w>0. Positivity of the kernel makes this definition valid, and the positive spectral buffers just multiply the odd projection by a scalar. No claim is made that these arbitrarily weighted observables are the physically normalized native Wilson source. The counterexample precisely rejects replacing pointwise error by a buffer-relative operator error using positivity alone.

Thus the central continuation must control a Wilson/source-specific buffer form, find a usable physical estimate on the shortened-period product, or use a different neutral posterior argument. A bounded signed remote error and transfer positivity do not supply either. The comparison permits Maxwell and neutral slow channels and does not resolve coherent curvature, perimeter losses, relative rare-event weights in the central corridor or small hidden spectral mass. No first missing inverse moment or gap. Independently checked finite geometry and [1536 transfer algebra fixtures](verify-central-wilson-insertion-form.mjs); no external or formal proof claim.
