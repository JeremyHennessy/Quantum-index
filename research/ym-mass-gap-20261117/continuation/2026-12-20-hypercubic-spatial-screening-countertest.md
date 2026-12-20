# Exact hypercubic countertest: temporal frequency need not force axial screening

December 20 UTC · Track A C/D1. The positive one-character norms in the [actual Wilson two-gap bridge](2026-12-19-wilson-native-phase-slip-comparison.md) do not imply a fast **spatial** rate merely because the character has high **temporal** frequency. A strictly positive, finite-range, exactly hypercubic Gaussian field with positive transfer through every axis violates that inference. The complete signed five-duration test is also nonzero and has the same axial decay in this control, so simply summing harmonics does not repair the proposed kinematic argument. This is not a result on actual Wilson energies.

## 1. Local positive four-dimensional control

On a periodic four-dimensional product of cycles of lengths L_i≥3 use one real scalar coordinate per site. Fix 0<ρ<1 and let S_i be the cyclic shift. Set

    Q_i = [(1+ρ²)I − ρ(S_i+S_i^*)]/(1−ρ²),
    Q = Q_0 ⊗ Q_1 ⊗ Q_2 ⊗ Q_3.

The measure is the centered Gaussian of precision Q. Strict positivity follows from the eigenvalues |1−ρe^(ik)|²/(1−ρ²). The precision couples only lattice points with each coordinate difference at most one step; it is finite range, not a sum of independent parallel lines. Translations and flips of every axis are exact symmetries, and permuting the axis lengths permutes the same model. On a hypercube all axis permutations are actual symmetries. One can take all lengths equal N=7n for the primary counterexample.

The real-space covariance is exactly

    E[ϕ(u)ϕ(v)] = Π_i C_(L_i)(u_i−v_i),
    C_L(r) = (ρ^r+ρ^(L−r))/(1−ρ^L),    0≤r<L.

This follows either by periodizing ρ^|r| or substituting the difference equation for Q_i. To verify positive transfer through any axis, whiten each axial slice by the square root of the transverse tensor precision. This is an invertible change of variables within each slice, so it can be made separately on each side of an axial reflection. The action becomes the product of independent axial circulant precisions Q_x, one for each transverse coordinate. The reversible Gaussian transition on standard-normal measure given by Y=ρX+√(1−ρ²)ξ has symmetric Mehler kernel and positive eigenvalues ρ^k on Hermite degree k: expansion of exp(tY−t²/2) and averaging ξ gives exp(ρtX−ρ²t²/2). Its cyclic product density, in Lebesgue coordinates on one chain, has exactly the displayed precision Q_x; the normalization is not altered by whitening in normalized expectations. Thus the transfer is self-adjoint, strictly operator-positive and trace-class on every finite slice. Reflection positivity follows by the cut factorization in these same variables. No large-time/cold approximation is used.

## 2. Exact same axial screening for each orthogonal harmonic

At time j on axial plane x put F_j(x)=A^(-1/2) Σ_(y,z)ϕ(j,x,y,z), with A the two-dimensional area. Let F_m denote the time Fourier mode with N^(-1/2) normalization. Put W equal to the product of Σ_r C_L(r) over y,z; this is positive. The exact covariance is

    E[overline{F_m(0)} F_m(r)] = W C_(L_x)(r) c_m,
    c_m = (1−ρ²)/(1+ρ²−2ρ cos(2πm/N)) > 0.

Indeed the two transverse sums give W, periodic time Fourier diagonalizes Q_0, and the axial covariance remains C. The one-character separated-to-coincident ratio is therefore exactly

    (ρ^r+ρ^(L_x−r))/(1+ρ^L_x) ≥ ρ^r/2.

Here the strictly positive axial transfer has degree-one excitations at energy −logρ/h for every orthogonal lattice momentum; the transverse operator changes source amplitudes, not this energy. Fix physical delay t>0 and mass parameter μ>0. Choose h=t/n, ρ=exp(−μh), L_x=N=7n and r=n. The above ratio remains a positive constant as n→∞, even for m about N/4 (choose m≡1 modulo 7 to stay in a nonzero positive part of the actual native detector). A putative geometry-only bound C exp(−c·dist(m,0)r/N), times coincident shell norm, would tend to zero for those m. The result also rules out fixed polynomial prefactors in n within this example. It does **not** rule out a bound small in absolute units using actual source amplitudes or a Wilson-specific dynamical restriction beyond symmetry and reflection positivity.

## 3. The full signed detector in this control is not a contact

For fixed axial displacement r, deform the corresponding linear slot source and take the same signed combination of two-point functions as in the native balanced five-duration design. With J in {n,2n,3n,4n,6n}, a_J=(3,−6,1,3,−1), use

    B(r) = Σ_J a_J Σ_(d=1)^(J−1) (J−d) E[F_0(0)F_d(r)].

The Hessian of a real linear-source partition function has a common factor two in this formula, after same-slot terms cancel; it is immaterial for ratios. At N=7n the exact original finite-period value is

    B(r) = W C_(L_x)(r) · ρ · 2q(1+q)(1−q)^4 / [(1−ρ)^2(1−ρ^N)],
    q=ρ^n.

The identity follows by summing the forward and wrapped geometric series, or applying the [native five-duration polynomial](2026-12-19-wilson-fixed-period-block-band.md); the replay checks the direct triangular sum. The factor is strictly positive for 0<ρ<1. At r≥1 it is not a spatial contact. In particular the cancellation that would be automatic for a source supported only on temporal coincidence does not happen. All temporal contributions, including the negative detector sectors, are included. The scalar comparator is not the non-Abelian stress trace. It illustrates that both the individual-harmonic inference and the proposed unconditional repair by combining signed harmonics require additional dynamical information in the actual theory.

The measure is hypercubic at the lattice level but not a demonstration of Euclidean rotational invariance in a continuum scaling. It neither asserts a Maxwell-like physical dispersion for compact Wilson nor contradicts a theorem using more structure (e.g. justified continuum boost/rotation constraints, an actual Wilson cone tied to the marked spectrum, or proved joint signed suppression). In particular one must not import a dispersion relation between momenta and energies from isotropic continuum field axioms before establishing the physical limit. Next decisive test is a Wilson-specific quantitative estimate on the original two-gap signed sum or nonlinear retained coupling, not another auxiliary positivity or symmetry argument. The absolute stress-source inverse-5/2 moment, null exclusion, dense-family threshold and continuum remain open.

The [exact rational replay](verify-hypercubic-spatial-screening-countertest-2026-12-20.mjs) checks 61,320 assertions, including the periodic difference equation, an independent two-axis tensor-precision check, the full triangular native detector and positive finite-separation ratio. It is not a numerical simulation of the target field theory.
