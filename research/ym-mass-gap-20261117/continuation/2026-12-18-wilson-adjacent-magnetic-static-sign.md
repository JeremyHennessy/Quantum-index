# The first adjacent-plaquette contribution has positive static susceptibility

December 18 UTC · Track A. Exact interacting compact SU(2) spatial Wilson Hamiltonian, continuous time, finite periodic cubic lattice of side at least five. This computes a signed connected coefficient of the actual neutral rest channel near **strong coupling**. It does not infer the low-frequency sign at weak coupling.

## Independent plaquette coefficients and actual Gauss states

Take H=T−Σ_p g_p A_p (omitting scalar offsets), T=a Σ_e n_e(n_e+2), a>0, and A_p=χ_1(U_p)/2. Write R=T^(-1) on the complement of the constant physical vacuum and zero on that vacuum; finite compactness and the product Casimir give the bounded reduced inverse. At zero spatial potential, A_p is exactly physical, orthogonal to the vacuum, squared norm 1/4, and kinetic energy 12a. The unperturbed vacuum is simple, so bounded analytic perturbation gives a Taylor series near zero at each fixed finite lattice. This proof makes no claim of a common convergence neighborhood across volumes.

For two distinct plaquettes p,q with a common link, reverse holonomies as needed, since SU(2) fundamental characters are real and unchanged by inversion. Write A_p=A(eX) and A_q=A(eY), with X,Y the disjoint three-link paths and A=χ_1/2. They are independent Haar under the unperturbed product law. Averaging over e,
```
Π_(n_e=0) A_p A_q = A(XY^−1)/4,
∥Π_(n_e=0) A_p A_q∥²=1/64.
```
The identity follows from Schur orthogonality (or the uniform quaternion second moment). The remaining n_e=2 contribution has squared norm 3/64, since ∥A_p A_q∥²=1/16 by conditional Haar integration of the two exterior paths, and the only shared-link degrees in 1⊗1 are 0 and 2. The six unshared links each remain degree 1 regardless of the projected component. Their two full physical kinetic prices are 18a and 26a. Hence the coherent shared-link intermediate has
```
⟨A_p A_q,R A_p A_q⟩ = (1/64)(1/18+3/26)/a = 5/(1872a).
```
For disjoint link supports, even if the plaquettes meet at a vertex, the sole degree assignment costs 24a and the analogous expression is 1/(384a). Their ratio is exactly 40/39. The analog of a single shared-link deletion before this calculation would lose one of the two physical intermediates.

## Connected signed coefficient

Let W=Σ_p g_p A_p. Because W_00=0, the fourth Rayleigh–Schrödinger energy coefficient is
```
−⟨1,W R W R W R W 1⟩ + ⟨1,W R W 1⟩⟨1,W R² W 1⟩ .
```
For the g_p² g_q² monomial, the terms with both initial multiplications on p and both final multiplications on q (or conversely) vanish: after removing the vacuum, A_p²=(1+χ_2(U_p))/4 has only the all-degree-2 on p component, orthogonal to its q counterpart. The other four orders each insert A_p A_q between the two single-plaquette resolvents. The first term therefore contributes −4⟨A_p A_q,R A_p A_q⟩/(12a)². The second contributes +1/(13824a³). Together, the connected g_p²g_q² coefficient is
```
0 if no link is shared,       −1/(539136 a³) if one link is shared.
```
In particular the shared-plaquette excess has a definite sign. General monomials of degrees ≤4 cannot contain any plaquette with odd multiplicity: under center flips on each link an odd-labeled support must be a mod-2 closed surface. Distinct elementary plaquettes share at most one edge, so if any of at most four distinct odd-labeled faces is present there cannot be four other faces to cover its boundary. The gauge-invariant Hamiltonians with couplings changed by these flips are unitarily equivalent, justifying the selection on Taylor coefficients directly.

One-plaquette fourth coefficient is 5/(221184a³): A_p² minus its vacuum has norm squared 1/16 and energy 32a. There are twelve distinct neighbors sharing a link with each plaquette and six unordered neighbor pairs per plaquette. The homogeneous quartic energy coefficient divided by plaquette count is therefore 11/(958464a³). These checks apply also to orthogonal neighboring planes, as well as coplanar adjacent squares. They are finite Taylor coefficients, not approximations used at weak coupling.

## What this pays for the complete homogeneous stress, and what it does not

At real sufficiently small g, differentiate the exact finite-volume ground energy with respect to the *independent* p and q couplings. The mixed derivative is −2 Re ⟨(A_p−⟨A_p⟩)Ω,(H−E)^(-1)_⊥(A_q−⟨A_q⟩)Ω⟩ by Feynman–Hellmann plus the reduced resolvent. For uniform g>0 and adjacent p,q the leading static integrated covariance is +g²/(269568a³), with remainder higher than second order in g at fixed lattice and a. It does not cancel at this order, even between different spatial orientations. Disjoint pairs have no second-order term. For the exact positive-frequency rest representative of the [original signed source](2026-12-17-wilson-diagonal-to-rest-maxwell-sharp.md), the sum of these off-diagonal covariances enters with the actual factor (2κ)²/V where κ is the spatial potential coefficient in that convention. The constant and total-H subtraction add no positive-frequency signal. This is a signed inverse-first response only, and says nothing about the sign of a very low band separately or a weak-coupling continuum gain. A nonzero static inverse-first response is consistent with both the Maxwell and [finite-rank](2026-12-18-finite-local-neutral-stress-cutoff-falsification.md) controls. The decisive next comparison must retain the energy window in the interacting regime; do not use the sign of this Taylor coefficient as a gap argument. [Prior-work comparison](manuscript-partial-color/PAPER-I-LINKED-PLAQUETTE-PRIORITY-2026-12-18.md); [exact checks](verify-wilson-adjacent-magnetic-static-sign-2026-12-18.mjs).
