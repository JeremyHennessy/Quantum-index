# The actual finite-period scalar band has a spatial positivity obstruction

December 19 UTC · Track A C/D1. We pivot from fitting stress corrections to spatial reflection on the **unmodified** native block test. The result is an exact obstruction: the same positive physical-time band cannot in general be regarded as a single positive screening measure in an orthogonal spatial transfer direction. The underlying Wilson action, marks and time normalization are never modified. A free massive control with an exact finite-volume negative reflection form demonstrates why orthogonal reflection positivity alone cannot close the estimate.

## 1. Exact coefficients for the original Wilson response

Use the original [five-duration Wilson response](2026-12-19-wilson-fixed-period-block-band.md) at its balanced period N=7n, n≥2. Let F_i be the first-order scalar action marks (both spatial and temporal couplings). For the moment one may keep a spatial density: distribute normal plaquettes symmetrically across their incident planes when an even density under spatial reflection is desired. Summing the densities gives exactly the previous rest mark. Because the literal second derivative contact is linear in the block duration, the fixed-period linear combination is the same combination of covariances of these **unchanged** slot marks. The signed lag weights on the time circle are

    W(ℓ)=Σ_(j in {n,2n,3n,4n,6n}) c_j Σ_(a,b in [0,j−1]) 1_(b−a=ℓ mod N),
    c_j=(3,−6,1,3,−1).

Thus W(0)=0 and ΣW=0 by the exact linear and quadratic duration cancellations. This distinction matters: contact cancellation in time does not impose positivity in a different transfer direction.

For κ_m=2πm/N, m≠0, the exact time Fourier multiplier is

    a_m=Σ_j c_j |Σ_(a=0)^(j−1) exp(i a κ_m)|²
       = −[2 cos x−6 cos(2x)+4 cos(3x)]/[1−cos κ_m],
    x=2πm/7.

Here cos(4x)=cos(3x) and cos(6x)=cos x. The zero harmonic has a_0=0. For z=2cos x and m not divisible by 7, z³+z²−2z−1=0, so the bracket in the numerator is 8−z−5z². Its signs follow from the real-root brackets (6/5,13/10), (−1/2,−2/5), and (−19/10,−17/10), assigned in order to m residues ±1, ±2, and ±3. Consequently the **negative sectors are exactly m≡±2 mod 7**, while ±1,±3 are positive, and multiples of 7 are zero.

This same calculation holds for each spatial two-point entry of the native Hessian. Spatial reflection positivity of the Wilson law, in the classical [Osterwalder–Seiler positivity setting](https://doi.org/10.1016/0003-4916(78)90039-8), supplies positive reflection forms for the individual time-Fourier sources (use the conjugate-reflected operator on the opposite spatial half). The balanced contrast is their **signed combination**. The orthogonality of time characters across spatial transfer does not replace that combination by a positive transfer form. This proof does not say the scalar spatial sum in interacting Wilson is pointwise negative; different sector spectral weights may overlap or cancel. The temporal forward transfer positivity of the original band is unchanged.

More generally every nontrivial cyclic real-even temporal lag filter with zero coefficient of the contact at lag zero has both signs in its discrete Fourier multiplier, since their sum is N times that coefficient. This applies before any additional stationary cancellation. Thus improving the time-band coefficients while preserving contact cancellation does not by itself make a positive spatial source.

## 2. The cost of uniform positivity cannot be a small correction

The minimal uniform shift in all harmonics to nonnegativity for this detector is exactly

    c_* = (8−z₂−5z₂²)/(1−cos(4π/(7n))),   z₂=2cos(4π/7).

Indeed only the ±2 classes can be negative and the smallest angular distance to 0 among them is at m=2,N−2. From the root brackets and 1−cos y≤y²/2, c_*≥343 n²/(8π²)>4n². An upper bound C n² follows from |Σ_(a=0)^(j−1) exp(i a κ)|≤j. In particular any real-even time filter correction ψ whose resulting multipliers are all nonnegative obeys ||ψ||_ℓ¹≥c_*, by testing the m=2 multiplier. The optimal constant shift corresponds to adding c_* times the ordinary **equal-time spatial covariance**, not a contact confined to the same spatial point. At the native h² normalization the coefficient debit is already order t², t=nh, prior to Q_h² and before any bound on the covariance. It is not a small perturbation at the t⁻³ physical target. This is a lower bound on filter cost, not on the actual Yang–Mills covariance.

## 3. Explicit obstruction even with a genuinely gapped extensive control

Take an ordinary nearest-neighbor massive real Gaussian on the periodic time circle and infinite lattice in a spatial direction (or embedded in a spatial torus with transverse momentum zero). Use the local linear scalar for the time source and the same five-duration detector. At time harmonic m write A_m=4+mass²−2cos κ_m; the spatial covariance at distance r≥0 is λ_m^r/(λ_m⁻¹−λ_m), with λ_m the smaller root of λ+λ⁻¹=A_m. For positive mass these are strictly in (0,1), and distinct for different |m|≤N/2. All ordinary time and space transfer measures for the relevant real conditional Gaussian model are positive; the filtered time response is the native positive Bohr-band expression. The **spatial** spectral measure of the filtered covariance has an actual negative atom at λ₂. No other absolute time harmonic shares that atom, and conjugate modes add with the same negative sign.

To see an explicit reflection violation, take a real polynomial P of the spatial shifts with roots at every other active λ_m, but not at λ₂. Put its coefficients on successive positive positions starting at any integer R≥1. The reflected quadratic form is the signed moment Σ_m a_m λ_m^(2R)|P(λ_m)|²/(N(λ_m⁻¹−λ_m)), strictly negative. This works arbitrarily far from the reflection plane, so a term of bounded spatial contact range cannot repair it. Positivity failure is not an effect of an infrared zero mode, a thermodynamic low-temperature trace bound, nor a sign in a formal perturbation expansion. Therefore positive spatial spectral screening alone is not a valid substitute for estimating the genuine signed block response. The original Maxwell sharp t⁻³ control and the hidden/light-state controls are unaffected.

The [verification](verify-wilson-native-band-spatial-reflection-2026-12-19.mjs) checks literal cyclic lag multipliers and sector signs, and computes the exact rational reflected quadratic forms on an independent 14×120 periodic massive Gaussian lattice at mass²=1. A fraction-free integer inverse of the 14-coordinate circulant resolvent gives a strictly negative filtered spatial reflection form, while the unfiltered one is positive for the very same spatial vector; the ordinary time-filter quadratic form at one spatial point is also positive. The roots used to select a rational test vector are rounded, but the final signs are strict exact integer comparisons, and the analytic infinite-line witness uses exact roots. This is a control, not a claim that the unmodified Wilson covariance has the Gaussian sign or rate.

## Next decision

This rules out importing unqualified spatial reflection positivity, even after local contact improvement or allowing new contact-free duration filters. A viable spatial route must estimate the **signed** difference between positive and negative Matsubara screening contributions with the original calibration, or obtain direct independent bounds on their source weights. Alternatively use genuine non-Abelian neutral dynamics without invoking spatial positivity of the full band. Neither the inverse-5/2 moment nor a physical threshold is established.
