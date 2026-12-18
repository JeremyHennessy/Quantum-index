# Only the conserved quadratic combination cancels the full leading Maxwell rest shell

December 18, 2026 UTC · Track A/D1. The [previous Maxwell lower bound](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) computed the order-five shell for the magnetic representative of the genuine homogeneous stress. This batch tests an entire proposed mechanism: could local tensor/stencil rearrangements cancel the soft vacuum shell, including the unfiltered stress, while preserving its leading quadratic normalization? For the specified quadratic class the answer is **no**. This is an exact comparator calculation, not a lower bound on the interacting Wilson vacuum.

## Setup and result

Work on the three-spatial-dimensional transverse Gaussian lattice Maxwell vacuum, infinite volume taken at fixed positive resolution. In midpoint phases put k_i=2 sin(p_i/2), w=|k|, n=k/|k|, P=I−nnᵀ, Jv=n×v, so JᵀJ=P. Take a centered, translation-summed, electric-even/magnetic-even quadratic mark (no mixed EB term) whose original rest pair matrix in these phases is specified by real symmetric even analytic 3×3 electric and magnetic symbols A(p), B(p) near zero. Fixed inversion-even finite stencils in correctly matched midpoint phases are included. Include the standard V⁻¹ᐟ² normalization before passing to infinite volume; the magnetic curl removes the p=0 ambiguity. No rotational or cubic symmetry of A and B is required. Assume bounded finite-stencil coefficients or, more generally, the indicated local Taylor bounds. Symbols containing coincident-point constants are Wick ordered; these do not create positive-frequency weight. No claim is made for nonanalytic, frequency-dependent or rescaling-dependent kernels without quantitative norm control, or for a different source parity.

Let a=tr A(0)/3, b=tr B(0)/3, X=A(0)−aI, and Y=B(0)−bI. The normalized integrated leading coefficient, after the common positive Fourier/Wick/radial factor, is exactly
\[
 Q(A,B)=2(a-b)^2+\frac{6\|X+Y\|_F^2+\|X-Y\|_F^2}{15}.
\]
It vanishes **if and only if** A(0)=B(0)=cI. In particular anisotropy does not give another null direction, regardless of sign of individual components. Let μ be the positive vacuum rest measure of this mark with a fixed oscillator convention. Then, for a fixed common constant c_* >0,
\[
 \left|\eta^{-5/2}\sqrt{\mu([\eta,2\eta])}-
          c_*\sqrt{Q(A,B)}\right|
 \le C\,\eta^2\big(\|A(0)\|_F+\|B(0)\|_F+D\big)
\]
for small η, where D bounds the even-symbol O(|p|²) remainders uniformly on the relevant chart. When Q>0 the inverse fifth diverges (every sufficiently low dyadic shell has weight bounded below by a positive constant times η⁵); if Q=0, the low shells are O(D²η⁹) and their inverse-fifth sum converges. In the zero case subtract the complete quadratic free Hamiltonian c∑(E²+B²), a stationary contribution; only the actual higher spatial derivatives remain. This is not a way to make a source with Q>0 summable, and a summable source in this massless comparator is not evidence of a gap.

## Proof of the angular and radial statements

For the vacuum pair p,−p the electric creator has imaginary momentum factor at each endpoint. The magnetic creator has opposite imaginary curl factors at p and −p. Dividing out the common frequency factor, the pair matrix on transverse polarizations is therefore
\[
 F_n=P A(0)P-J^{T}B(0)J
\]
up to an overall sign. One can independently fix the relative sign by pairing the equal isotropic electric and magnetic quadratic Hamiltonian: it cannot create a vacuum pair. The complete squared pair weight is a positive Wick constant times w²||F_n||², not a sum of the separate electric and magnetic squares. On the two-plane perpendicular to n, J is the quarter-turn and JᵀBJ=tr(PB)P−PBP. Set S=A(0)+B(0) and b_n=tr(PB(0)). The square equals tr(PSPS)−2b_n tr(PS)+2b_n². Uniform sphere averages use E n_i n_j=δ_ij/3 and E n_i n_j n_k n_l=(δ_ijδ_kl+δ_ikδ_jl+δ_ilδ_jk)/15. The first term averages to (7tr S²+(tr S)²)/15. The product b_n tr(PS) averages to (6tr B tr S+2tr BS)/15 and E b_n²=(6(tr B)²+2tr B²)/15. Separating trace and traceless terms yields Q as written.

The two-photon energy is exactly 2w and the only low shell in the Brillouin zone is near p=0. Use the smooth local coordinate k; its positive Jacobian is 1+O(w²) after extracting d³k, while A(p(k))−A(0) and B(p(k))−B(0) have norm ≤C D w². On η/2≤|k|≤η, the radial integral of w² over d³k is a constant times η⁵. Compare the square roots by taking the L² triangle inequality for the actual weighted matrix functions, before performing the angular integral. The Jacobian square-root difference is O(w²) and the pair-matrix difference is O(Dw²); these pay the displayed estimate without dividing by Q. In particular it is stable even as the coefficients approach the null line. In the null case F_n vanishes for every n, paying O(w⁴) extra shell power. The proof needs both actual transverse polarizations and the rest constraint; nothing about thermal common energies or finite-volume image errors is inherited.

## Consequence for the Wilson control

The [exact ordinary Wilson stress split](2026-12-18-wilson-staple-exterior-stress-split.md) and the [original rest Ward representative](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md) may rearrange force, ordinary magnetic and exterior terms, not silently change the source. Any such local even finite-stencil rearrangement preserving the leading free scalar coefficient difference a−b leaves a strictly positive Maxwell soft coefficient. Adding the free Hamiltonian shifts a and b equally and leaves Q exactly unchanged. If a proposed stencil produces an η⁹ gain because it moves to a=b with both traceless parts zero, it has erased the leading source, not shown suppression of the original Wilson neutral component. Conversely the theorem does not exclude a genuinely interacting cancellation, new long-distance suppression, or a rigorously justified interacting change of state. It singles out a practical acceptance criterion: prove a scale-resolved bound for the complete source **without** tuning away its nonstationary Maxwell-normalized quadratic coefficient. No ordinary Wilson infrared amplitude has yet been bounded by this calculation.

The exact [fixture](verify-maxwell-quadratic-null-space-2026-12-18.mjs) reconstructs the quarter-turn through an integer cross-product matrix and compares it entry by entry to the transverse trace form. It independently uses the six coordinate axes (weight 1/15 each) and eight normalized cube corners (3/40 each), an exact cubature for the degree ≤4 even averages in this argument. There were 30,607 exact rational comparisons across general noncommuting symmetric pairs and pure scalar pairs. This fixture is not thermodynamic simulation.

[Kogut–Susskind’s canonical Hamiltonian formulation](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) is the standard Hamiltonian context, not a priority claim. [Lüscher–Weisz (1985), opening and action-coefficient discussion](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-035.pdf#page=1) cancels ultraviolet scaling violations by adjusting the action; it does not license replacing a nonstationary retained observable by a stationary one. The angular identity here is an elementary applied control, not a new manuscript originality claim. Frozen manuscript and readiness remain unchanged.
