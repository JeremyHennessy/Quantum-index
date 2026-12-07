# A vacuum-gapped Wilson fiber has nonvanishing finite-period weight at vanishing detuning

December 7 UTC · Track A C/D1 · exact compact Wilson kinetic benchmark. Tests whether the [physical vacuum fiber estimate](2026-12-07-wilson-vacuum-fiber-innovation.md) can transfer to the original-period response for the **same kind of conditionally centered source**, with no magnetic tuning. The [earlier cap comparison](2026-12-02-thermal-scale-wilson-transfer-innovation.md) gives a stronger bounded-moment vacuum rate than the worst-case all-L² bound; both are vacuum statements.

## The original compact model and mark

Use two independent one-link spatial circles (winding links, each with its own Gauss projection), with temporal Wilson plaquettes and no spatial plaquette on these one-dimensional components. This is a fixed compact gauge model, not a hypercubic four-dimensional approximation. One component's physical space is the Haar class functions on SU(2). Its genuine compact Wilson transfer k has orthonormal characters χ_n, n≥0, as eigenvectors, with eigenvalues κ_n=I_(n+1)(β)/I_1(β). This follows by central convolution and gauge projection; the physical vacuum is χ_0=1. The full physical space and transfer are the tensor product of these two complete spaces. Write a=β⁻¹ for the physical time step and choose β an increasing sequence of even integers with the original period N=β. No period dilation, omission of high-energy states, or changed couplings between the two copies is used. The period is one in these time units.

Take the one-link innovation of F(U,V)=χ_4(U)χ_2(V) with respect to removal of U. In the vacuum law this is F itself because Haar averages χ_4 to zero. In the original periodic slice law the exact conditional mean of F is c_(β,N)χ_2(V), with c_(β,N) the one-circle thermal mean of χ_4. This is because the two full systems factorize before taking the slice marginal. The genuinely conditionally centered mark J_N=(χ_4−c_(β,N))χ_2 is uniformly bounded. The subtraction cannot change any off-diagonal matrix element between different first-circle labels. For instance between i=(0,6) and j=(4,4) the amplitude is exactly one: χ_4 χ_0=χ_4, and χ_6 occurs once in χ_2χ_4. This is not an exact zero-frequency atom.

## A resonance split by the actual Wilson dispersion

Let h=n(n+2). From the fixed-order [modified Bessel expansion](https://dlmf.nist.gov/10.40) the exact logarithmic expansion at each fixed label is
```
log κ_n = −h/(2β) − h/(4β²) + (h²/24−3h/16)/β³ + O_n(β⁻⁴).
```
For clarity the first three nonlog coefficients at Bessel index ν have numerators −z, z(z−8), and −z(z−8)(z−24), with denominators 8,128,3072 and z=4ν²−1. The coefficient of β⁻³ in the logarithm is z(z−24)/384 before subtracting index 1. This is an expansion on a fixed finite set for the selected resonance; it is not used to estimate the high-label partition.

The sums of h are 48 in both cases. The sums of h² differ by 1152. With E_i=−a⁻¹log(κ_0κ_6) and E_j=−a⁻¹log(κ_4²), both tend to 24, but their positive detuning satisfies |E_i−E_j|=48β⁻²+O(β⁻³). More generally any two non-permutation fixed pairs with the same sum of squared Bessel indices separate at that same order: equality of the sums of squares and fourth powers would fix the unordered pair. A bounded product of characters that connects the pairs in both coordinates witnesses that splitting after exact conditional centering. The example does not use any anomalously small vacuum excitation. The first positive physical energy tends to 3/2, since the all-label bound below puts every n≥2 at energy at least 2β log(1+3/(2β))→3, whereas the n=1 energy tends to 3/2.

## Uniform lower bound at the declared original period

The genuine full partition is Z_N=(Σ_(n≥0)κ_n^N)². The [all-label bound](2026-12-05-wilson-full-strength-two-pulse-neutral-seam.md) κ_n≤(1+3/(2β))^(−n) for β≥2 bounds Z_N uniformly for N=β and dominates the tail by a fixed geometric series, so Z_N→(Σ exp(−n(n+2)/2))². The selected symmetric thermal matrix element has mass
```
Z_N⁻¹ (κ_0 κ_6 κ_4²)^(N/2) |⟨i,J_N j⟩|² → Z_∞⁻¹ exp(−24) > 0
```
per orientation, at a strictly positive frequency tending to zero. A fixed number of true transfer steps on either side of the source only adds spectral factors tending to one for these fixed labels. Removing the diagonal or subtracting the zero-frequency plateau does not remove the pair. Every inverse-positive-power frequency integral for this benchmark's discrete measures therefore loses uniformity (a contribution of order β^(2p) for frequency power −p). This is not a claim of divergence of the inverse moment of the weak limit: the pair can collapse into the zero-frequency atom in that limit, which emphasizes the need for uniform estimates before passing to limits.

In the vacuum the same mark F sends the vacuum only to (4,2), at limiting energy 16; even the thermal-centering correction, if applied to the vacuum vector, has only an extra vacuum-to-(0,2) leg with positive energy. Thus the actual vacuum innovation comparison, even alongside a uniform physical vacuum gap, cannot pay the fixed-period detuning weight of a centered mark. This exact identical-coupling mechanism differs from the [positive weak magnetic splitting](2026-12-05-wilson-two-loop-soft-excited-bohr-control.md); it uses kinetic dispersion rather than a tunable magnetic asymmetry. Neither comparator rules out a special cancellation or interacting bound for the complete, physically normalized four-dimensional stress trace.

The [separate finite fixture](verify-wilson-resonant-fiber-finite-period.mjs) passed 5,574 exact checks of the expansion algebra and Haar character overlap, including 594 distinct unordered resonances. Next seek a Wilson-specific restriction on the **actual stress mark** inside common-energy excited bands, rather than borrowing another vacuum contraction. No mass-gap or originality claim.
