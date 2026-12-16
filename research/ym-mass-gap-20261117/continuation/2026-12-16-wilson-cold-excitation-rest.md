# Cold signed Wilson rest shells from electric excitation density

December 16 UTC · Track A C/D1 · base cb4cb9daf9dd88a5e7cf06c3eb164a86bb45b511.

**Result.** At any original period \(B\ge1\) in the ordered compact SU(2) strong-electric regime, the full genuine signed, spatially uniform stress source satisfies
\[
 \mu_{S,B}([\eta,2\eta])
 \le C g^5\left(\eta+\frac{e^{-cB}}{B\eta}\right),
 \qquad 0<g\le g_*,\quad g^2\le\eta\le g.
\]
Constants are independent of volume and original period (and this proof needs no even-period magnetic sign cochain). In particular, \(B\ge (4/c)\log(1/g)\), \(B\ge1\), gives \(Cg^5\eta\) throughout the admitted band: \(O(g^6)\) at \(\eta=g\), \(O(g^7)\) at \(\eta=g^2\). Unlike the [local center-flip result](2026-12-16-wilson-local-center-flip-rest.md), the gain persists for arbitrarily large \(Bg\). The argument uses electric excitation density under the exact **rotated** Gibbs law, not independent excitations, spectral smoothing, or a suspected physical gap. It does not go below \(g^2\) at fixed \(g\).

## 1. Rotated Gibbs electric occupation, uniformly in volume

Use the [actual finite-order compact Wilson normal form](2026-12-15-wilson-uncut-submagnetic-rest-bound.md) on the gauge-invariant Hilbert space, with the compact link Hamiltonian in the conventional [Kogut–Susskind construction](https://doi.org/10.1103/PhysRevD.11.395). In the normal form's electric units let \(K=\sum_e K_e\), where the kernel of each \(K_e\) is the one-dimensional space of constants on the link. Denote its projection by \(P_e\) and the product electric vacuum vector by \(\Omega\); this vector lies in the Gauss space. For a local link set \(A\), \(P_A=\prod_{e\in A} P_e\) tensored with identity outside \(A\). The elementary bound
\[
 I-P_A \le \sum_{e\in A}(I-P_e)\le \kappa_1^{-1}\sum_{e\in A}K_e
\]
uses the strictly positive first *electric* link eigenvalue \(\kappa_1\), not a physical gap of \(H\). It restricts as a form to the Gauss space.

Write \(\widetilde H=K+D+R\), \(D=\sum_{j=1}^5 g^j D_j\), \(R=O_{\rm loc}(g^6)\). Each Hermitian anchored density of \(D_j\) can be taken to commute with \(K\): apply the exact local electric-period average to each density (it preserves support and fixes the sum) and take its Hermitian part if necessary. A supported, locally electric-diagonal density \(d_A\) preserves the one-dimensional support vacuum, since commutation with the full \(K\) implies commutation with \(\sum_{e\in A}K_e\) on its support. Subtract its support-vacuum value \(d_A^0\). Then the resulting operator is supported on \(I-P_A\), so its quadratic form in absolute value is at most \(2\|d_A\|(I-P_A)\). Uniform weighted incidence gives \(|D-\langle\Omega,D\Omega\rangle|\le CgK\) in the sense of upper and lower forms. Only the trivial extensive norm \(2\|R\|\le CVg^6\) is used for the shifted remainder. Thus with the irrelevant scalar shifted out,
\[
 H_0=\widetilde H-\langle\Omega,\widetilde H\Omega\rangle
 \ \ge\ (1-Cg)K-CVg^6,\qquad
 \langle\Omega,H_0\Omega\rangle=0.
\]

Let \(\rho\) be the exact period-\(B\) Gibbs state of \(H_0\). Its free energy is at most the free energy 0 of the pure trial state \(\Omega\). Relative entropy against the Gauss Gibbs state of \(K\) at \(B/2\) gives
\[
 S(\rho)\le (B/2)\langle K\rangle_\rho+\log\operatorname{Tr}_{\rm Gauss}e^{-BK/2}.
\]
These quantities are finite at fixed volume and period: \(D+R\) is bounded there, and the link heat trace and its energy moment converge at every strictly positive time. Gauss heat trace is bounded above by the unrestricted product heat trace, whose log per site is at most \(C e^{-cB}\) for \(B\ge1\). In detail, a link has multiplicities \((n+1)^2\) and Casimir energies growing quadratically in \(n\); the ground term is one and the remaining sum is at most \(C e^{-B\kappa_1/2}\) by factoring out its smallest exponent and summing the convergent residual at \(B=1\). No assertion that the full heat trace is small as \(V\) grows is used. Combining the energy lower bound and entropy upper bound, with \(1-Cg\ge3/4\), proves
\[
 V^{-1}\langle K\rangle_\rho \le C\left(g^6+B^{-1}e^{-cB}\right).
\]
The normal form is used here to avoid treating the unrotated ground state's ubiquitous virtual plaquette occupation as real excitations.

## 2. Signed common block and every error in the original source

The original signed-source decomposition has \(J=O_{\rm loc}(g^2)\), \([K,J]=0\), and uses only finitely many local coefficients. Just as for \(D\), give each anchored density of \(J\) its own exact electric average. Each triple-support term of \([J,[D,J]]\) is Hermitian after taking the Hermitian part, supported on the union of its local sets, and commutes with the local electric operator there. Its union-vacuum scalar is zero: each entry acts as a scalar on that vacuum, so the nested commutator vanishes there. Hence it is bounded as a form by its norm times \(I-P_{\rm union}\), not by the identity. Overlap incidence for the nested commutators gives the form bounds \(\pm[J,[D,J]]\le Cg^5 K\). Separately, \(\|[J,[R,J]]\|/V\le Cg^{10}\) by the established local interaction norm. The exact thermal positive first moment identity therefore gives
\[
 \int_0^\infty\omega\,\mu_{J,B}(d\omega)
 \le C \{g^5(g^6+B^{-1}e^{-cB})+g^{10}\}.
\]
This step retains the actual even and odd common-block terms together. It neither conditions to the electric vacuum nor assumes all thermal pairs are low-energy: the finite-volume expectations are in the exact conjugated Wilson Gibbs state.

Use the original period-independent finite-ball and off-electric estimates to add the remaining *signed* contributions. Their proven error is at most \(C(g^{17}/\eta^5+g^5\eta+g^{15}(1+\eta^2)/\eta^3)\) on the named band. Each summand, as well as \(g^{10}/\eta\) and \(g^{11}/\eta\), is at most \(C g^5\eta\) there. Dividing the common first moment by \(\eta\) and inserting these terms proves the bound. The slowly varying Boltzmann factor is a density estimate, not a count of global common states.

## 3. Limits and controls

The two-level parity crossover from the previous run does not violate this estimate: it pays no electric cost for the degenerate common block (\(K=0\) on both local levels). The unique electric product vacuum and local vacuum annihilation were required. The proof does not assume that individual electric labels equal physical energies and allows all hidden modes in the exact physical spectrum. The thermal density could be small while a local source has weak but nonzero access to low-energy weight; nothing authorizes using this estimate below its band. Maxwell and logarithmically soft comparisons remain valid falsification controls for any extrapolation to a common gap; none is excluded by this strong-electric finite-mesh theorem. In particular no inverse-5/2 continuum conclusion follows from knowing only a moving band \(g^2\le\eta\le g\). Neither vacuum limit nor continuum limit was interchanged with the exact original-period calculation.

**Next:** test whether the vacuum-vanishing common interaction admits a separate original-Hamiltonian low-frequency comparison below \(g^2\), rather than increasing the normal-form order or extrapolating the cold bound. [Independent fixture](verify-wilson-cold-excitation-rest-2026-12-16.mjs) checks supported vacuum annihilation with degenerate excited blocks, an unrestricted bounded-remainder commutator vacuum test, the electric support projection and all six cold-shell exponent comparisons over 101 scales (11,326 exact assertions). The Gibbs entropy and operator argument, not these finite algebraic fixtures, establishes the uniform estimate. No external review or priority claim.
