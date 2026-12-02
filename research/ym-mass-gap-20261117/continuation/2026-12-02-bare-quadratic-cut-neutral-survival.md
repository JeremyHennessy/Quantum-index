# The neutral part of the quadratic bare cut-force metric survives color screening

2026-12-02 UTC. The [actual adjoint cut screen](2026-12-02-source-weighted-bare-adjoint-cut-coercivity.md) excludes unscreened propagation of one bare color in an auxiliary Laplacian on the actual cut. The symmetric quadratic version has a screened traceless part and an exactly identifiable neutral part. It is not the complete physical trace covariance.

## The actual compact probability estimate also screens spin 2

Use the same two tangent plaquettes Q₁,Q₂ and disjoint active-link heat baths conditional on the entire inactive four-dimensional exterior. Each conditional density is bounded by C(1+β)^(3/2) with respect to Haar, even for arbitrary frozen curved or coherent exteriors. If Q=cos θ+n sin θ then Ad Q rotates by angle 2θ. In the traceless symmetric rank-two real tensor representation D₂(Q) the complex weights are m=−2,−1,0,1,2. Indeed the xz,yz entries for axis e₃ rotate at the same angle, the xx−yy,2xy entries at double angle, and the axisymmetric line stays fixed. Away by ε from {0,π/2,π}, all nontrivial phases e^(2imθ) are at distance ≥cε from 1. The unit Frobenius tensor Z_n=√(3/2)(nnᵀ−I/3) spans the remaining fixed line P_n, and

    ||(I−D₂(Q))w||² ≥ c ε² ||(I−P_n)w||².

The Haar angle density (2/π)sin²θ bounds the forbidden angular mass by Cε. The earlier transverse tube of radius δ has exact Haar mass δ². Set ε=c₀(1+β)^(-3/2), δ=c₁(1+β)^(-3/4); first require Q₁ to avoid its angular shell, then Q₂ to avoid both its angular shell and |Im Q₂×n₁|<δ. Taking constants small enough gives probability ≥1/2 uniformly under the actual conditional law. The overlap of fixed directions is ⟨Z_n,Z_{n'}⟩=P₂(t)=(3t²−1)/2, t=n·n'. The sum of two complementary projection squares is at least (1−|P₂(t)|)||w||²≥(1−t²)||w||²/2. The chosen tube gives 1−t²≥δ². Thus the two compact holonomy squares cost cε²δ²||w||² uniformly in w.

The same holonomy telescoping and internal coordinate paths in every good cut box give dimensionless spectral bottom g₂≥c/[ℓ³((1+β)^(9/2)+ℓ)]. With ℓ³∼C log(1/a) the bad cut has arbitrarily prescribed polynomially small probability in the ordinary law and under the genuine normalized fixed trace tilt, using the prior f²/E[f²] density budget, not a fictitious tilted heat bath. At logarithmic β, g₂≥c log(1/a)^(-11/2). The earlier positive range-one binomial series for the regularized physical inverse square root yields uniform off-diagonal screening between sets at fixed positive physical distance, including for polynomially bounded random sections averaged under the actual fixed-source tilt.

## The exact scalar is not screened

Use the **same** cut links for transport of both tensor factors, as in the balanced cut with common boundary. Sym²(Ad) splits orthogonally into the normalized invariant tensor I/√3 and its traceless complement. The Laplacian is exactly L₀⊕L_U^(2), where L₀ is the ordinary scalar Laplacian. This synchronized transport is neither a product of two independent path kernels nor transport along two independent gauge fields.

At one fixed tangential direction and consistently based endpoint, let K_x be the real [actual centered boundary force](2026-12-02-native-spatial-cut-mixed-boundary-force.md), and S_x=K_x⊗K_x, s_x=|K_x|². Its neutral coefficient is s_x/√3. With G_i=(m²+a⁻²L_i)^(-1/2), m>0 fixed, the exact pairing between two cut vertex sets A,B is

    ⟨1_A S,G_sym 1_B S⟩ =
      (1/3)⟨1_A s,G₀ 1_B s⟩ + ⟨1_A S_tr,G₂ 1_B S_tr⟩.

Here S_tr is the traceless tensor, not the physical stress trace. The actual force with β included is bounded at cutoff by 2β||F||∞, a polynomial budget. Thus at fixed positive physical separation of the sets the last term is negligible to arbitrary prescribed cutoff power in the fixed positive trace tilt. The first term is nonnegative for the single-source square; for two distinct signed forces the coefficient is instead K_x^F·K_x^G, which need not be positive.

There is no analogous cutoff-scale decline of the scalar off-diagonal operator. At any fixed physical rectangular torus with N vertices the nonzero Fourier eigenvalues of a⁻²L₀ are ≥c_p|k|² for reduced integer k, from the elementary sine bound. At a fixed t_p large enough, the sum of the nonconstant heat Fourier multipliers is ≤1/2 uniformly in mesh, hence all heat kernel entries are ≥1/(2N) for t≥t_p. The positive heat integral of the inverse square root gives G₀(x,y)≥c_(p,m)/N. Normalized indicators on separated regions of fixed positive physical volume therefore have a nonvanishing pairing as mesh decreases. This tests the auxiliary metric, not whether the actual force stays nonzero in the ordered physical limits.

## Consequence

Noncommuting actual Wilson fluctuations do screen the traceless quadratic color transfer in this metric, but they do not screen the invariant scalar transfer. A genuinely interacting estimate for the physically normalized neutral-source coefficient, or a new direct complete cut-mean bound, is still needed. Its source scale, signed covariance and large-separation limits have not been controlled; there is no identity equating the auxiliary expression to the complete variance. The scalar obstruction survives Maxwell; hidden low-energy or logarithmically improved gapless spectra remain possible. No implication for physical coherent curvature control, perimeter-normalized observables, unbounded-depth blocking or the stopped-singleton covariance. Exceptional-cut probability was paid relatively only at the fixed positive source norm. No new inverse trace moment or gap. Separate internal check and [2,560 tensor fixtures](verify-bare-quadratic-cut-neutral.mjs) verified the angular gap, paired witness and scalar split; no formal or external review.
