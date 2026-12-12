# A native electric-tail guard closes the anisotropic Hamiltonian light-front readout

December 12, 2026 UTC · Track A D1/C · exact base 1b2f99e49d9e81ffbc005138e7fa37a21fd584f3 · branch-only research.

**Result.** In the actual interacting compact SU(2) Wilson time-continuum limit at fixed spatial spacing, a complex endpoint rotation spread across a fixed physical guard controls the original thermal **local electric** label tail uniformly in spatial volume and in B≥B₀>0. The upper tail is at most exp(−2J log J+O(J)) for a selected link; all local electric polynomial moments follow. Consequently the restricted absolute light-front bound now includes the true unbounded electric Casimir plus the signed magnetic part of the same local Hamiltonian source, with no electric cut in the answer and no common thermal energy deletion. The normalized positive timelike tube mass is O(δ) and the annular null atom is absent in the spatial thermodynamic limit, under the same strict physical speed margin as before. This is not the spatially refined isotropic normalized stress or a common mass-gap result.

## 1. Spread the complex rotation on the actual periodic Wilson body

Use all links, magnetic faces, and the exact Gauss projection of the [original light-front result](2026-12-12-wilson-commutator-light-front.md), with time spacing a, spatial spacing ℓ, kinetic Wilson coupling β=κ/a, spatial coefficient aγ, and normalized temporal one-link character ratios. On raw slice Haar space put Tₐ=Mₐ Kₐ Π Mₐ, Mₐ=e^(aV/2), V=γΣₚwₚ, Π the site Gauss projector. It commutes with the two factors. Thus the exact m-step kernel integrates the product of unprojected kinetic kernels with original magnetic weights, and has **one full Haar gauge average at the far end**. No seam holonomy is fixed. The endpoint weight on each boundary is half an ordinary spatial action. Let N=B/a and Zₐ=Tr Tₐ^N. Scalar kinetic normalizations cancel; do not normalize the interacting path at each rotation.

Select a single spatial link e and a unit imaginary quaternion Q. Let D_Q be the signed raw left-rotation generator on that link, choosing the analytic continuation sign so e^(uD_Q) corresponds to x_e→exp(iuQ)x_e. On the left endpoint of an m-step guard rotate that link, and in interior time layer r use exp(z(1−r/m)Q) on the same link. For real z the interior substitutions are Haar translations. By cycling the defining normalized trace their two adjacent rotations combine to a **single** relative rotation of angle z/m in the kinetic face. Each affected spatial plaquette contains this link once and carries just one angle ±z(1−r/m); other links and the right endpoint, including its gauge average, are untouched. This is an equality of the real translated kernel, extended analytically in z: the scalar part of each quaternion word extends complex linearly and inverses of the rotated factor are explicit. Compact integration over fixed raw variables preserves the entire identity.

Write tₐ=ma. The real part of the rotated scalar differs from the original one by at most cosh(u times the stated angle fraction)−1. The odd term with sinh is imaginary, not charged as an absolute linear action. At most four spatial faces meet the link per slice, and the sum of slice weights with the half endpoints is m. The actual pointwise bound is therefore
\[
 |(e^{uD_Q}T_a^m)(x,y)|
 \le e^{C_a(u,t_a)}T_a^m(x,y),\quad
 C_a=m(\kappa/a)(\cosh(u/m)-1)+4\gamma t_a(\cosh u-1).
\]
The left kernel is identified from its real rotations by raw circle weight decomposition and analytic continuation into the finite compact kernels, as for the [ordinary-cut exponential moment](2026-12-03-native-collective-electric-moment-ordinary-cuts.md). This is not a PSD order on a complex kernel. In particular the guard changes the kinetic coefficient in the debit from κ/a to a bounded physical price: for fixed u and tₐ→t>0, Cₐ→κu²/(2t)+4γt(cosh u−1). No volume appears. Coherent fields are not assumed small.

## 2. Pay the Gibbs local moment without changing the period

Fix B≥B₀ and take k=ceil(B/B₀), t=B/(2k)∈[B₀/4,B₀/2]. For the time refinement take N multiples of 2k, with m=N/(2k), so no circumference is rounded. The standard even-Schatten cyclic integral (alternate the kernel and its adjoint) bounds ||e^(uD_Q) Tₐ^m||_(2k)≤e^Cₐ Zₐ^(1/(2k)). A bounded selected-label cap P_R on the left only decreases this norm. Hölder on the real remaining power m(k−1) gives
\[
 \|P_R e^{uD_Q}T_a^{N/2}\|_2^2/Z_a\le e^{2C_a},
 \quad
 \frac1{2k}+\frac{k-1}{2k}=\frac12 .
\]
For k=1 there is no residual power; the identity is the direct Hilbert–Schmidt integral. The cap commutes with raw rotations. Average over the Haar directions of Q **with the cap still in place**. On the actual local highest-weight j this is the central scalar
\[
 \phi_j(2u)=\frac{\sum_{r=0}^j e^{2u(2r-j)}}{j+1}
           =\frac{\sinh(2u(j+1))}{(j+1)\sinh(2u)} .
\]
Individual rotations are not assumed to preserve Gauss. Their capped axis average is central and does, and the trace is in the original projected law. The proof needs no factorization of the thermal state across links. For each fixed u its finite-a bound is uniform in sufficiently small a, e.g. the kinetic part is at most κu² cosh(u)/(2t).

At fixed finite spatial volume the temporal limit is the [actual Hamiltonian](2026-11-27-wilson-bridge-hamiltonian-limit.md#norm-resolvent-passage-with-spatial-volume-fixed-for-the-passage) H=(1/2κ)Σₑ(−Δₑ)−V. The no-wrap finite-volume norm-resolvent and half-period trace-tail argument in the [last light-front report](2026-12-12-wilson-commutator-light-front.md#1-the-native-transfer-and-an-explicit-regime) gives trace-norm convergence of the fixed-period heat operators: truncate on a finite energy window, use norm convergence of spectral projections there, and bound the trace of the complement by the common half-period trace times exp(−BM/2). Thus pass the bounded P_R moment first, then R→∞ by monotone convergence. For the original Gibbs state ⟨·⟩_{B,L} on the Gauss space we obtain
\[
 \big\langle\phi_{j_e}(2u)\big\rangle_{B,L}
 \le \exp\{(4\kappa/B_0)u^2+4\gamma B_0(\cosh u-1)\}.
 \tag{1}
\]
The newly proved tail is uniform in L, B≥B₀, and the chosen link, even if the full trace is extensive. For u≥1, e^(2uj)/(j+1) is increasing and is one term in φ_j with its correct divisor. For J≥1 take u=log(2+J) to get
\[
 \Pr_{B,L}(j_e\ge J)
 \le (J+1)\exp[-2J\log(2+J)+C(1+J+\log^2(2+J))].
 \tag{2}
\]
This is a local color tail in fixed Hamiltonian parameters, **not** a tail in vacuum-relative physical transfer energies, and not a claim of a Gaussian electric-energy tail. Arbitrary fixed polynomial moments and exponentially small polynomially weighted high-j tails follow. At a fixed imaginary rotation the finite-mesh statement also supplies every needed fixed-degree polynomial bound.

## 3. Identify the original signed one-step source

Let Fₓ be a translated Hermitian local sum of the genuine link terms (−Δₑ)/(2κ) and spatial γ(1−wₚ), with the declared finite support, arbitrary fixed real signed coefficients and physical density factors (for the full local Hamiltonian energy take every outgoing link and every based plaquette with coefficient ℓ⁻³). Its real diagonal electric sum is self-adjoint on its maximal spectral multiplication domain (the finite Peter–Weyl support is a core). The magnetic multiplier is bounded. This remains true for negative coefficients without identifying that maximal domain with the intersection of the separate link domains. Translation and Gauss symmetries are exact. One need not infer it from the bounded magnetic component.

In the original time-discrete transfer, after removing the purely scalar trivial-normalizer derivative, the kinetic one-step logarithmic mark is
\[
 J_{e,a}=M_a K_a D_{e,a}\Pi M_a,\qquad
 D_{e,a}(j)=\frac{\beta}{a}\partial_\beta
               \log[I_{j+1}(\beta)/I_1(\beta)] .
\]
The signed magnetic analog is the exact two endpoint half-mark, \(\tfrac12( W_pT_a+T_aW_p)\) with \(W_p=\gamma(1-w_p)\), obtained by subtracting the spatial log-coupling derivative and adding the scalar γTₐ. The kinetic normalization subtraction and scalar addition affect only zero Bohr frequency and do not change this positive-frequency shell. These are derivatives of the actual native factors, not the generator of a field-update algorithm.

For the necessary local polynomial price, let r_ν=I_(ν+1)/I_ν, ν≥1. Under the positive density proportional to (1−x²)^(ν−1/2)e^(βx), r_ν=E x and r_ν′=Var x by [the Bessel integral](https://dlmf.nist.gov/10.32.E2) and integration by parts. The rescaled y=β(1−x) is a Gamma(ν+1/2,1) tilted by the decreasing function (2−y/β)^(ν−1/2) on [0,2β] and zero afterwards. The first two positive moments are therefore at most those of the Gamma law (compare the two-sample covariance of an increasing and a decreasing function). For ν≤β/4 and β≥4, r_ν≥1/2 and β²r_ν′≤(ν+1/2)(ν+3/2). Sum β²r_ν′/r_ν for ν=1,…,j. For j>β/4 instead use the exact derivative \(\partial_\beta\log(I_{j+1}/I_1)=r_{j+1}-r_1+j/\beta\) by the [Bessel recurrence](https://dlmf.nist.gov/10.29.E1) and 0<r_ν<1. This proves \(|D_{e,a}(j)|\le C_\kappa(j+1)^3\) for all j and all sufficiently small a. At any fixed j the Gamma tilt converges, in normalized first and second moments, to the original Gamma law by domination; its rescaled variance tends to ν+1/2. Thus D_{e,a}(j)→j(j+2)/(2κ) with the correct sign and no additional coupling factor.

Here is why no unresolved uniform **source** tail is hidden in this temporal limit. At each fixed L and B, first cap just D_{e,a} to j≤R. This bounded mark converges strongly to the capped physical electric operator by coefficient convergence, Mₐ→I in norm and Kₐ→I strongly. Spectral tests with compact frequency difference converge by the previous finite-window argument, using trace tails only at the current finite volume. In the uncapped remainder, write S=(N−2)/2 and estimate the original oriented norm ||(J_{e,a}−J_{e,a;R})Tₐ^S||₂/Zₐ^(1/2). Drop the bounded left factors at fixed L and control the capped tail of D_{e,a} acting on MₐTₐ^S by the polynomial bound and an axis-averaged exponential. For a fixed u>0:
\[
 e^{uD_Q}M_aT_a^S=M_{a,Q,u}\,e^{uD_Q}T_a^S,\quad
 \|M_{a,Q,u}\|_\infty\le
   \exp(a\|V\|/2+2a\gamma(\cosh u-1)).
\]
The identity is the analytic continuation of real endpoint multiplication; M_{a,Q,u} rotates only the same selected link in the multiplier. The bound includes the ordinary full real action and its four affected half-weight faces. To bound the remaining exponentially weighted thermal norm, use the guard proof for N′=N−2k (a multiple of 2k). Since S≥N′/2, the extra k−1 powers cost at most e^((k−1)a||V||), and Tr Tₐ^N′/Tr Tₐ^N remains bounded at fixed L and B by the same half-period and finite-energy convergence. This shorter **auxiliary bound** is never substituted for the original readout or asserted uniform in volume. Averaging over Q weights the dressed high-j tail by φ_j(2u); the ratio of (j+1)^6 1_{j>R} to this weight tends to zero exponentially in R. This supplies the uniform-in-a remainder before passing the physical temporal limit. The momentum-averaged norm is the same one-site norm by Fourier orthogonality, and Hilbert–Schmidt Cauchy–Schwarz bounds the difference of positive marked squared weights against any bounded joint test. Thus all signed cross terms and the true original e^(−(B−2a)E_i^a) anchor tend to their Hamiltonian values at fixed L. No time refinement uniform in increasing spatial volume is inferred.

## 4. Pass the real-time estimate through the full unbounded mark

Only now work in the Hamiltonian law, with (1) and (2) uniform in L. For F_R truncate each electric term at j≤R, leaving the original magnetic terms unchanged. Then ||F_R||∞≤C(1+R)², and for every fixed c the original thermal L² error ||F−F_R||_(2,B,L)≤C_c exp(−c R), by (2) and the finite number of terms. Defining the unbounded two-point functions by this L² limit is equivalent to their Gibbs spectral sums because the original one-site quadratic moment is finite. Stationarity preserves the bound under any real time translation. Cauchy–Schwarz in the original positive Gibbs state gives a uniform commutator difference at most C_c exp(−cR) at arbitrary time and displacement: expand the two products, pay one small factor and one uniform quadratic norm in each term. This uses neither any control on global heat nor equality of conditional/exterior means.

For **bounded** F_R use the [physical Lieb–Robinson interaction-picture bound](https://arxiv.org/pdf/1410.8174#page=3) previously applied to the actual Wilson lattice. F_R has unchanged exact support and gauge symmetry, and the prefactor rises only as (1+R)^4. Let d=|x|_tor−v|t|, where v=32e ℓγ. On d>0 the actual Gibbs commutator obeys
\[
 |C_{F;B,L}(t,x)|\le
 C(1+R)^4e^{-d/\ell}+C_c e^{-cR}.
\]
Take R=ceil(d/ℓ), choosing fixed c≥1. Absorb the polynomial into half the exponential. For d≤0 use twice the uniform original thermal quadratic norm, not an operator norm of F. This gives a source-weighted exponential exterior cone for the **complete unbounded source and all its signed terms**, with the same speed v. It does not claim unbounded-operator norm locality. No step removes a physical low spectral state.

Now take v<1, a fixed smooth radial momentum annulus with 0<q₀<q₁<π/ℓ, and the same positive-energy cutoff ψ as in the preceding result. Thermal detailed balance is exact by the trace-eigenvector order identity at finite volume, now justified by the genuine quadratic moment. Divide by (1−e^(−Bω)) only on that support. The same Schwartz time convolution and exact spatial periodization apply with the new scalar Gibbs commutator bound and uniform small-t quadratic anchor. The positive pushforward of χ(p)ψ(ω) by ω−|p| in every spatial limit has a C∞ density with uniform derivative bounds on each order (also when B varies at or above B₀). Absolute timelike shell mass on δ/2≤ω−|p|≤δ is O(δ), so the inverse-half-power dyadic shell sum is finite for this actual anisotropic Hamiltonian observable; the exact null atom on the tested annulus is excluded. All ordered limits are time mesh first at fixed torus and B, then spatial volume, then arbitrarily narrow tubes. This does not assume the same statement on a finite-volume spectral comb.

## 5. Scope and decisive next use

The electric operator is no longer a missing ingredient in the stated fixed-spatial-spacing, strictly subluminal comparison. The new input is the spread **physical-duration** normalized electric guard combined with a thermal, distance-chosen bounded-source approximation, not another phase filter or vacuum projection. The isotropic problem still does not pay a commutator bound on the true unit-speed light front: the crude v and the physical-normalization constants have no adequate spatial-refinement control, and the complete calibrated isotropic stress is not identified by this Hamiltonian comparison. Likewise this frequency readout does not establish ambient covariance outside the tested band. No inverse-5/2 result for actual four-dimensional Yang–Mills, no spectral threshold on a dense family and no external originality claim.

Strict v<1 is essential to this proof, not to decay in all theories; transverse Maxwell propagates at unit speed and can nevertheless pass the positive shell comparison by coarea. Purely local electric moments need not control massless collective modes or exclude hidden states; the log-soft and lightfront atom countermodels remain relevant. Pointwise complex bounds kept the whole interacting compact path, avoiding a Gaussian cutoff, signed entry cancellation assumption or perimeter normalization. The positive moment was proved in the complete projected state and not in an auxiliary thermal sector. The real-time bound neither identifies electric label with physical energy nor discards coherent/exterior information by conditioning.

[Reproducible checks](verify-wilson-electric-guard-light-front.mjs) independently reconstruct the quaternion relative-angle identity, exact period allocation, compact weight polynomial, even trace comparison, derivative bounds and speed-preserving thermal cut. They are finite algebra and comparator fixtures, not actual spectral simulation or external review. Next Track A decisive test: bound the source-weighted **physical isotropic** stress commutator near speed one directly, or a fixed-scale ambient neutral response, rather than further optimizing this fixed-spatial-spacing electric guard.
