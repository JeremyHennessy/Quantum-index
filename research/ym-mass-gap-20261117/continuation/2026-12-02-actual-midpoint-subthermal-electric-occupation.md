# Actual normalized trace excludes jointly subthermal electric occupations at a kinetic midpoint

2026-12-02 UTC. This adds a complementary **lower-occupation exclusion** to the [actual high-electric midpoint estimate](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md), at the same isotropic Wilson coupling, physical normalization and thermal partition. It bounds the part of the source whose cut wavefunction stays in very small spin on many marked edges. It does not estimate all typical occupations or the small physical transition differences that survive.

## Unconditional half-link tails, and then a relative bridge estimate

Normalize the central one-link density to c_β(v)=Z_β⁻¹ exp(−β h(v)), h(v)=1−Re v, Z_β ≍ β^(-3/2) for β≥1. Let p_β be its positive spectral convolution square root using the established compact midpoint construction. Its fundamental Fourier coefficient is sqrt(r₁(β)), so E_(p) βh=β[1−sqrt(r₁(β))]≤C from the full-link radial estimate. For independent X,Y of law p, unitarity gives |XY−1|≥|X−1|−|Y−1|. If s≥C/√β, P(|Y−1|≤s/2)≥1/2 by the second moment. Thus P_(p)(|X−1|>s)≤2 P_(c_β)(|XY−1|>s/2), proving P_(p)(βh>z)≤C exp(−c z), including small z by enlarging C. This does not suppose an independent midpoint bridge after its endpoints are fixed.

The root density has sup ≤C β^(3/2). In fact the previous [Bessel slope estimate](2026-12-02-actual-positive-kinetic-midpoint-electric-tail.md) integrated from β to infinity yields I_(ν+1)(β)/I_ν(β)≤(1+(ν+1/2)/β)^(-1), using the fixed-ν limit one. Its product for ν=1,…,n is r_n(β)≤exp(−c n²/(β+n)). Therefore the character sum at identity Σ_(n≥0)(n+1)² sqrt(r_n(β)) is at most C β^(3/2) by splitting n≤β and n>β. Absolute values of all characters are bounded by their dimensions. The square-root density is already identified with this positive central kernel.

Fix 0<θ<1/2 and a sufficiently small δ>0 with δ/θ below the root exponential-moment radius. For fixed link endpoints U,V with half densities A(W)=p_β(W⁻¹U), B(W)=p_β(W⁻¹V), apply Hölder under the finite positive measure A(W)B(W)dW:

    ∫ A B exp[δβ h(W⁻¹U)] dW
        ≤ (∫ A B dW)^(1−θ) (∫ A B exp[(δ/θ)βh(W⁻¹ U)] dW)^θ
        ≤ C_θ c_β(U⁻¹V)^(1−θ) β^(3θ/2).

In the last factor use the other half-density's supremum and the first half-noise's true unconditioned exponential moment. Multiplying by Z_β to restore the two **unnormalized** half links, the right side is at most C_θ exp[−(1−θ)β h(U⁻¹V)]. This is the needed endpoint-relative comparison, not an assumed bound on each pointwise normalizer.

## Actual midpoint action moment without changing the period

On the original compatible periodic Wilson torus, take one positive kinetic midpoint and its antipodal mate, and at the first mark m distinct transverse plaquettes with pairwise disjoint edges. On the midpoint W and its left site U use the compact product triangle: for any marked plaquette p,

    h_p(W) ≤ 5[h_p(U)+Σ_(e∈p) h(W_e⁻¹ U_e)].

This holds for each orientation after inverse links, since the chord is bi-invariant. With the moment exp[t β Σ h_p(W)], apply the bridge comparison with δ=5t on the 4m affected link kernels. Take θ first and then 5t/θ small. The remaining kinetic factors are unchanged. The gauge projection causes no additional factor: the midpoint multiplier is gauge invariant, the central half-convolution commutes with site gauges, and thus R* (midpoint multiplier) R has one gauge average of the positive marked half-link integral. The comparison at each endpoint pair is invariant under the same gauge change; left-site plaquette prices are gauge invariant.

The resulting unnormalized one-step marked kernel is bounded pointwise by C^m times the *actual* Wilson step with multiplier exp[5t β Σ h_p(U)+θβ Σ h_temporal], on the m endpoint faces and 4m temporal faces. This inequality is only a positive-kernel inequality. By the [actual marked slab moment](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md), choose both exponent coefficients within its uniform small-tilt range. Close the original periodic trace including its true other midpoint and unaltered whole steps. At the same partition Z, for time count T with log(2+β)/T bounded, one obtains

    E_mid exp[t β Σ h_p(W)] ≤ exp(C m),
    P_mid(β Σ h_p(W)>K m) ≤ exp[−(tK−C)m].

The root factorization integrates out exactly, so no change of thermal length, common absolute energy cutoff, or assumption about a vacuum is involved. The argument also works on either equivalent midpoint.

## An actual narrow electric projection on the marked face centers

Select one edge e_i per marked face p_i. Let P_J be the simultaneous product of Peter–Weyl projectors onto n_e≤J on these edges at the first midpoint. These commute with the gauge action and each other. When all other edges are fixed, the m face prices are independent coordinate tests **under product Haar**, with each h a left/right translate or inverse of its single-link version. This Haar fiber is used for a deterministic support/representation uncertainty upper, not as the Wilson probability.

Put E={β Σ h_p≤Km}. Using the radial integral at β/K and the exponential Markov bound with negative exponent, its conditional Haar volume satisfies

    Haar(E | inactive) ≤ [C (K/β)^(3/2)]^m,

for fixed K and β≥K. The reproducing diagonal of the product electric projection is D_J^m, D_J=Σ_(n≤J)(n+1)²≤C(J+1)^3. Therefore the L∞–L² estimate on each Haar fiber gives

    ||1_E P_J|| = ||P_J 1_E|| ≤ [C (J+1)^(3/2)(K/β)^(3/4)]^m.

This applies also on the invariant slice subspace; indicator and electric projectors preserve that subspace.

Let N=N_mid=R N₀ R* be the actual signed normalized trace half-kernel, with the complete source F strictly inside the chosen half. By exact reflected balancing and the pointwise envelope of its two source factors,

    ||1_(Eᶜ) N||_HS²/Z ≤ ||F||∞² P_mid(Eᶜ).

For E the deterministic area-of-Haar bound multiplies the **true paid separated norm** ||N||_HS/sqrt Z. For each prescribed A>0 choose K large first, then fixed γ>0 sufficiently small. For J+1≤γ√β at sufficiently weak coupling, the resulting actual source estimate is

    ||P_J N||_HS/sqrt Z ≤ e^(−A m) (||N||_HS/sqrt Z + ||F||∞).

There is no power of the transverse lattice volume beyond the number of marked slots. The bound also holds for the complementary kernel side by adjoint. For the projector that *at least* ρm marked edges have n≤J, use the commuting-projector union bound on the **squared** Hilbert–Schmidt norm over all subsets of ceil(ρm) marks. Pay at most 2^m and increase A before choosing γ. Thus for any fixed ρ>0 a sector in which that fraction of marks is strictly subthermal can be removed to arbitrary mesh power by choosing a sufficiently large multiple of log(1/a) separated or edge-disjoint spatial marks at fixed physical volume. The polynomial envelope of the actual normalized F and its bounded ordered separated norm pay that cost.

## What this says about actual low physical transfer states

A simpler site-cut estimate follows independently from the [actual physical low-band cap](2026-12-02-actual-low-transfer-band-local-action-tails.md): combine the same deterministic Haar uncertainty at the site with ||1_(Eᶜ) Π_u||≤exp[(u−cKm+Cm)/2], where Π_u projects to actual normalized Wilson transfer eigenvalues ≥exp(−u). This gives ||P_J^(site) Π_u||≤e^(−A m)(1+e^(u/2)) after the same parameter choices. In particular u=aEphys at fixed physical Ephys is allowed. It does not identify individual site degrees with midpoint degrees. If desired the midpoint **event** comparison before closing the trace has operator norm ≤Λ exp[−(tK−C)m]: replace the marked roots by normalized weakened kinetic convolution times the unchanged c₀ factors (fixed ratio bounds), sandwich to T'≤T in form because normalized r_n are increasing in β, then use ||e^(5t A_B)T'||≤||e^(5t A_B)T'e^(5t A_B)||^(1/2)||T'||^(1/2) and the existing localized positive action tilt estimate for T. Applying to R T^(-1/2) Π_u gives the same cap on the unitary image of actual low transfer states at midpoint, and hence the same occupation exclusion there. The source estimate above does **not** require this latter band restriction.

## Limit and proof impact

A physical low-energy state and the low *electric* cutoff are not interchangeable. The actual physical sector can occupy thermally sized link spins: the small-occupation configurations excluded here cannot exhaust its neutral collective content. Together with the prior high-electric removal, this brackets the many-link representation occupancy of the signed source on an actual positive cut, without bounding the middle, typical occupations. It removes an actual part of the candidate neutral channel under native normalization; it does not control long-distance correlation, hidden physical states, or the D1 moment. The mechanism is an uncertainty estimate consistent with Maxwell, coherent curvature and logarithmically improved gaplessness.

Independent internal review checked the half-root tail, same-period gauge comparison and signed source projection. [20,458 finite checks](2026-12-02-verify-midpoint-subthermal-occupation.mjs) cover compact chord, a positive finite bridge model and projector unions; these are not simulations of the interacting law or external certification.
