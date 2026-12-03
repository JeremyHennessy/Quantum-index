# The actual signed trace pays its high electric midpoint sector on the same periodic page

December 2, 2026 UTC. This gives a cutoff-priced upper in the genuine isotropic periodic Wilson law, without a restriction to low **absolute** transfer energies. It uses complete antipodal cuts at kinetic midpoints, retaining the original Wilson period and partition function. The controlled sector is a representation projection in the actual half-kernel, not a classical high-action event and not a physical transfer gap. No upper on the remaining typical neutral sector is claimed.

## Complete positive kinetic midpoints

On the full transverse slice Haar space let M be the actual spatial half-action multiplier, Π the site-gauge projector, and C the tensor kinetic convolution from the unnormalized single-edge weight exp[−β(1−Re v)]. The true one-slice transfer is T=M C Π M. Each edge convolution commutes with the independent left and right actions, so C and all its central Fourier multipliers commute with Π. Set R=C^(1/2) Π M, with the same unnormalized partition factors. Then R*R=T.

To realize these midpoints without a sign problem, the normalized vMF law on SU(2)=S³ has positive spherical convolution roots by [Kent's infinite-divisibility theorem](https://doi.org/10.1112/plms/s3-35.2.359). On S³ the zonal convolution equals the central SU(2) convolution: the real part of the product of two radial quaternions uses their independent uniform relative-axis inner product. Take a central fourth root and convolve it with itself; on each character the resulting scalar is the **positive** square root of the vMF multiplier, even if one initially doesn't specify root signs. The Bessel coefficients decay factorially at fixed β, so the square-root coefficients give a smooth density by absolutely and uniformly summable character derivatives. Uniqueness of the Haar Fourier representation identifies this nonnegative smooth density with the normalized spectral square root. Multiplying by the unnormalized square root of the original constant coefficient and applying the positive Haar gauge projection gives nonnegative kernels R and R*. Thus one may split a true kinetic step into R*R and introduce an actual auxiliary slice between the factors. Integrating that slice recovers the exact native marginal. This does not assert that the fractional power of the **full** interacting transfer, including M, is a positive kernel.

Use a circle of 2ℓ original steps, and choose a step midpoint and its exact antipode. No sites are added to the original clock; the two kinetic splits are two exact factorizations of those steps. Let F be a real signed actual normalized trace packet supported strictly away from both split steps, keeping its full bare stencil. Its half-kernel N0 on the ℓ−1 whole original steps between the split steps is signed and obeys pointwise

    |N0(x,y)| ≤ ||F||∞ T^(ℓ−1)(x,y).

This is simply absolute value of the original signed insertion against the original positive Wilson density. On the auxiliary cuts the signed numerator is Nmid=R N0 R*, while the unmarked half is R T^(ℓ−1) R*, symmetric and nonnegative. Its opposite half is the reflected transpose. The full partition is still Z=Tr T^(2ℓ) by cyclicity and R*R=T. Hence the true squared balanced midpoint conditional source norm is ||Nmid||_HS²/Z, just as at ordinary equal [site cuts](2026-12-02-balanced-planar-collar-norm-and-unequal-slab-control.md), now in the exact positive midpoint enlargement. No estimate of the kernel denominator at a fixed boundary is needed. This construction is at every finite allowed regulator; no equivalence of a moving half-step physical smear with a fixed off-grid continuum test is assumed.

## An operator-priced selected electric tail

Select k actual midpoint transverse links on one cut. For their highest weights n_e, write S=Σ_e n_e(n_e+2)/(β+n_e+1). Let P_H be the simultaneous Fourier projector onto S≥H; representations on different links commute with one another and with the site-gauge projector. This is not a pointwise indicator of a link field. Increase the temporal action at the corresponding marked edges of a single original kinetic step from β to b_+=(1+δ)β, with fixed 0<δ≤1/2, leaving other edges and spatial multipliers unchanged. The true strengthened transfer T_+ has pointwise 0≤T_+≤T, since all affected Euclidean price factors decrease and then are integrated over the same gauge variables. No positive-semidefinite inequality T_+≤T is asserted.

For completeness the scalar form comparison follows directly. The unnormalized character coefficient is c_n(b)=2e^(−b) I_(n+1)(b)/b, so c_n/c_0=I_(n+1)/I_1. Under density proportional to e^(b x)(1−x²)^(ν−1/2) on [−1,1], r_ν=I_(ν+1)/I_ν is the mean of x and r_ν′=Var x. These are the [Bessel integral and recurrence](https://dlmf.nist.gov/10.32). Put Q=b(1−x²)−(2ν+1)x. Differentiating (1−x²) times the density and integrating by parts gives E Q=0, E[(x−r_ν)Q]=−E(1−x²), and E Q²=E[(1−x²)(2bx+2ν+1)]. Therefore by Cauchy and b E(1−x²)=(2ν+1)r_ν,

    ∂_b log r_ν ≥ (2ν+1)/[b(2b+2ν+1)].

Sum ν=1,…,n, integrate to b_+, and use the true single-edge price mean 1−r_1(b)≤C/b for β≥1 (the ordinary compact radial cap bound). The latter pays log[c_0(b_+)/c_0(β)]≥−Cδ. On the selected tensor indices this yields C P_H ≤ exp(Cδk−cδH) C_+ in operator order. Sandwich with M and Π to get

    R* P_H R ≤ exp(Cδk−cδH) T_+.

The unnormalized c_n coefficients are essential: normalizing the strengthened kinetic factors at their own constants would lose pointwise domination by T.

## The actual signed trace incurs no thermal partition or transfer-energy loss

The exact high electric squared norm on one cut is

    ||P_H Nmid||_HS²/Z
      = Tr[N0 T N0* R*P_H R]/Z.

The operator N0 T N0* is positive semidefinite, regardless of the signs of N0. Insert the just-proved form bound, then write the remaining trace as a four-kernel integral. Both T and T_+ have nonnegative kernels; replacing the two signed insertion kernels with their absolute envelopes and using the pointwise bound on T_+ gives

    0 ≤ ||P_H Nmid||_HS²/Z
        ≤ exp(Cδk−cδH) ||F||∞² Tr[T^(2ℓ−1) T_+]/Z
        ≤ exp(Cδk−cδH) ||F||∞².

Apply the same argument to Nmid* for the opposite auxiliary cut. This is not a comparison of different thermal periods, a common-energy truncation, or an application of operator order to signed pointwise insertions. It pays all excited near-degenerate thermal pairs in this **high electric** sector.

For the actual fixed normalized grade-four trace packet the [pinned terminal envelope](https://github.com/JeremyHennessy/Quantum-index/commit/2d6feffbfdc5edb6ed6d523c5dbbb425070cdbb6) gives ||F||∞≤a^(-4-o(1)) at fixed support. The displayed estimate therefore discards the high part at either midpoint to any chosen mesh power by taking H=C_M(k+log(1/a)), on the original page, without an absolute-energy cutoff. No coincident physical source norm is presumed. For one marked link on the logarithmic clock this discards n_e≫β, not typical indices of order sqrt(β). Thus it does not make the surviving projection finite-dimensional at fixed physical volume.

## Effect on C/D1

A high representation obstruction in complete positive midpoint source tests can now be removed without cutting away unknown high common thermal energies or distorting periodic normalization. The estimate cannot be used for individual midpoint coordinates outside its required selected-cost threshold, nor does it control low electric neutral propagation, the complete stress correlation as separation grows, or the first missing inverse spectral moment. It covers a genuinely interacting finite operator sector, not a proof that the scalar trace resembles a free Gaussian; Maxwell and softened gapless spectra remain viable comparators. Coherent curvature, perimeter attenuation and hidden low weights are not excluded. The next decisive step would require an interacting upper on the surviving low electric complete midpoint source, or a relative signed comparison beyond the cap used here.

Independent internal review checked midpoint insertion, unnormalized form versus kernel order, signed four-kernel domination, and the period. The [fixture](2026-12-02-verify-native-positive-kinetic-midpoint.mjs) checks Bessel ratios and the finite midpoint algebra, not a Wilson simulation, a novelty claim or formal proof replay.
