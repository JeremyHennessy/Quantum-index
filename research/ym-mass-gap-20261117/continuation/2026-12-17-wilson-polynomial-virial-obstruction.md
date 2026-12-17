# The actual compact Wilson rest source is not a commutator plus a global energy polynomial

December 17 UTC · Track A D1 · base `4c887853705b733fa16cf82b73671a0b8eef8b7a`. Genuine interacting ordered-time SU(2) Wilson theory at finite spatial regulator; all positive couplings, with no assumed gap. This is a quantitative obstruction to an all-energy virial/cohomology shortcut, not an obstruction to every frequency-local commutator estimate.

## 1. Operator and claim

Use the physical Gauss subspace of L²(SU(2)^links) on the periodic cubic spatial graph with each dimension at least three, with normalized Haar measure. The ordered-time Hamiltonian is H=K−gW, K=−(1/2) sum Δ_e≥0, g>0, W=q sum_p χ_p, and χ_p=Tr_fund(U_p) is the unnormalized real fundamental character, one plaquette per unoriented boundary. The factor q>0 implements the trace convention (q=1 for the character, q=1/2 for the normalized trace); electric units are those in which a fundamental link contributes 3/2. The standard [Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) and [ordered Wilson transfer matching](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.15.1128) are the setting, not proofs of the bound below. Use the exact rest mark M=2gW/√V, V the number of spatial sites. The complete signed rest insertion differs by a scalar and a multiple of H in this convention; including those terms just changes the polynomial below. An additional physical multiplicative source calibration scales both sides of the bound.

For any real polynomial P and any commutator form C=i[H,A] with well-defined vanishing diagonal on every physical eigenvector (e.g. A maps the eigenvector core into Dom(H)), if M−P(H)−C extends to a bounded operator R, then P must be constant and

    ||R|| >= m (sqrt(9+(qg)^2)−3)/sqrt(V),

where m is the size of any family of vertex-disjoint elementary plaquettes. In particular a uniform O(1) global residual bound fails in growing cubic boxes at fixed g. More generally, the same estimate applies to the supremum of absolute eigenvector diagonal residuals, with infinity allowed. No sum involving an unbounded A or R is cyclically permuted.

## 2. Two exact thermal endpoints on the same physical Hilbert space

The compact finite-product kinetic heat trace, and hence the boundedly perturbed H heat trace, are finite at every B>0, also on the physical subspace. The spectrum there is unbounded with finite multiplicities: all different character spins on a single loop already give infinitely many independent physical functions, and the compact full Laplacian has compact resolvent. At g=0, the Gauss projector and K commute with multiplying any one link holonomy by −1. For an individual χ_p, one such flip changes its sign, so its exact physical Gibbs expectation is zero at every B (no single flip is needed to reverse the whole W). At fixed B, the exact Gibbs derivative in the coefficient of −W is

    0 <= d/dg <W>_(B,g)
       = B integral_0^1 Tr[rho^t W_c rho^(1−t) W_c] dt
       <= B ||W||^2,

with W_c=W−<W>. In the energy basis, the integrated positive weight is the logarithmic mean of the two Gibbs probabilities. Its bound by their arithmetic mean follows by weighted AM–GM followed by integration. This gives the variance bound and then the displayed operator bound. Bounded perturbation of the heat trace justifies differentiation by Duhamel; heat-split traces are bounded by the same weighted mean. Therefore 0≤<W>_(B,g)≤Bg||W||², so <M>_(B,g)→0 at high temperature in **each fixed box**. No physical refinement or increasing-volume limit has been exchanged with that conclusion.

At low temperature use an exact physical product variational state. For each selected plaquette the constant and its character are orthonormal, Kχ_p=6χ_p, and the diagonal χ_p³ moment vanishes by the link sign symmetry. The normalized state from the lower eigenvector of the two-dimensional energy matrix

    [[0, −qg], [−qg, 6]]

is gauge invariant and has energy 3−sqrt(9+(qg)²). Distinct selected plaquettes use disjoint links and vertices, so kinetic contributions and selected plaquette expectations add for the product trial state. Every unselected plaquette has a link outside the union of selected boundaries: otherwise its connected four-cycle would be one of those disjoint cycles. Its expectation is zero by flipping that unused link. Thus E_0≤−m(sqrt(9+(qg)²)−3), and positivity of K implies that every ground vector has <M>≥2m(sqrt(9+(qg)²)−3)/√V. The B→∞ normalized Gibbs limit is the ground-space average, so no simplicity assumption is needed. On an L³ torus choose the 1–2 faces with lower coordinates even and staying within 0,…,L−1, at every height. This gives m=L floor(L/2)²≥V/9.

## 3. What cannot be subtracted, and what this leaves open

A diagonal matrix element of C is zero before summing. If the residual diagonal is uniformly bounded, then |P(E_n)|≤||M||+||R|| along an unbounded sequence of physical eigenvalues, so P is constant. Take thermal averages at the two endpoints on the same box. Each must differ from that constant by at most ||R||. Their separation is at least 2m(sqrt(9+(qg)²)−3)/√V, proving the assertion. A formal virial or Poisson argument that discards stationarity by fitting a constant, total energy or any fixed-degree polynomial of total energy cannot make the full global mark a regular commutator. This remains true at a coupling where the model already has an independently proven finite-spatial-regulator gap: the lower bound concerns **diagonal** response, not true low excited energies. No claim combines it with auxiliary electric labels.

This does **not** rule out subtracting the actual entire stationary spectral block (non-polynomial, possibly with degeneracy matrices), using exact nonzero harmonics, choosing energy-dependent non-polynomial Debye-like subtractions, or constructing a direct source-local strictly off-diagonal derivative bound with explicit losses. The high-temperature limit used to expose a global counterexample says nothing about the finite-period inverse fifth stress moment in the weak physical limit. Keep the exact stationary cancellation; the next interacting estimate must act on the original strictly positive-frequency source or pay a genuinely source-relative residual there. Hidden low states, Maxwell, log-soft continua, correlated exterior means and rare relative amplification remain untreated by this result.

The [independent arithmetic fixture](verify-wilson-polynomial-virial-2026-12-17.mjs) passes 239,126 checks: elementary SU(2) fusion versus Catalan moments, explicit torus packing and every unused-edge witness for sizes 3–22, and exact variational lower comparisons on 1,600 rational couplings. The analytic proof carries the unbounded-Hilbert-space and thermal assertions. No external review, continuum claim, manuscript change, or mass-gap proof.
