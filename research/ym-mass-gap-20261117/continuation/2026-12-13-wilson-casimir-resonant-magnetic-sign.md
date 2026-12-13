# Exact-resonance magnetic frustration in a genuine compact Wilson cube

December 13, 2026 UTC · Track A C/D1 · exact base a4df381ca3176d526240e192be8a12ece121ecb2 · branch research only.

**Result.** The original SU(2) magnetic generator has a negative six-face cycle **inside one exact eigenvalue of the sum of all electric Casimirs**, not just inside a wide thermal window. It survives arbitrary common even lifts, where all six transition magnitudes stay bounded below and have explicit nonzero limits. In the actual time-refined compact Wilson cube, the negative cycle also survives in the whole continuously identified interacting spectral cluster at all sufficiently small positive magnetic couplings, uniformly over the lifts. Thus no mere rephasing of electric channel basis vectors makes this projected dynamics entrywise sign-definite, even at exact kinetic resonance. This concerns a fixed graph and an uncalibrated magnetic block, not a physical infrared bound.

## 1. Exact Gauss channels, no kinetic detuning

Use probability Haar, the [Kogut–Susskind Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395) in unit-quaternion Casimir normalization, and the [prior exact cubic magnetic conventions](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md). Vertices are bit vectors \(0,\ldots,7\), with edges oriented from even to odd bit parity. In the matrices below label the unoriented edge indices \(0,\ldots,11\) in this order:
\[
 (01,02,04,13,15,23,26,37,45,46,57,67).
\]
Let \(D=\sum_e(-\Delta_e)\); an electric label \(n\) contributes \(n(n+2)\). The physical spin-network convention is normalized Peter–Weyl edge matrices and normalized sorted trivalent Wigner intertwiners. Each row below is an actual unique trivalent network; triangle and parity are checked at all vertices. Let \(F=\sum_{p=0}^5 W_p\), \(W_p=\operatorname{Re}\operatorname{Tr}_{1/2} U_p/2\) be the genuine magnetic action up to its constant part. Use faces numbered by fixed coordinate 0,1,2 and coordinate value 0,1 in that order. Their edge sets are \(1269,\ 347(10),\ 0248,\ 567(11),\ 0135,\ 89(10)(11)\), with parentheses marking two-digit indices.

| Channel | Twelve labels in declared edge order | Face to next |
|---|---|---:|
| \(A_0\) | 1,2,1,3,2,4,2,3,0,1,2,1 | 4 |
| \(A_1\) | 2,1,1,4,2,3,2,3,0,1,2,1 | 5 |
| \(A_2\) | 2,1,1,4,2,3,2,3,1,0,1,2 | 0 |
| \(A_3\) | 2,2,0,4,2,3,1,3,1,1,1,2 | 1 |
| \(A_4\) | 2,2,0,3,1,3,1,4,1,1,2,2 | 3 |
| \(A_5\) | 2,2,0,3,1,4,2,3,1,1,2,1 | 2 |

Every row has sum 22 and square sum 54, hence common exact \(D=98\). On each displayed face there are precisely two \(+1\) and two \(-1\) moves. Add \(Q=2u\) to every cube label in every row, an arbitrary nonnegative even lift. Each triangle exponent increases by \(u\), admissibility is preserved, and the common exact energy becomes
\[
 C(Q)=98+68Q+12Q^2 .
\]
No continuum dispersion approximation or identification of representation labels with the *interacting* energies is used here. In particular the arrays occupy one true eigenvalue of the time-refined electric operator, not just the approximately common value from a finite Wilson step at a large coupling. Projection onto the **entire** electric eigenspace \(P_{C(Q)}\) preserves the six matrix entries exactly; taking a six-dimensional subspace as though it were invariant is not needed.

The example also embeds in a full nonaliasing periodic cubic regulator by assigning every other edge the trivial representation. The additional incident trivial legs do not change the normalized invariant spaces on these chosen vertices. Distinct elementary faces do not have the same four-edge parity support. An elementary \(W_p\) changes label parity only on its own four edges; no other plaquette contributes to the specified transitions. Hence the cycle remains in the full original summed projected generator, without discarding exterior plaquettes. The cluster perturbation claim below is uniform over lifts at fixed graph, not uniform in the number of exterior plaquettes.

## 2. Signs and absolute lower, including a phase reconciliation

At each touched vertex write the two marked edges first in their induced order, with spectator third. For original labels \((n,m,o)\), let \(a=(n+m-o)/2,\ b=(m+o-n)/2,\ c=(o+n-m)/2,\ J=a+b+c\). In Bargmann form the invariant is \([12]^a[23]^b[31]^c\), with norm squared \(a!b!c!(J+1)!\). The four local normalized squared coefficients, in move order \(++,+-,-+,--\), are the numerators
\[
 (a+1)(J+2),\quad b(c+1),\quad c(b+1),\quad a(J+1)
\]
over \(2(n+1)(m+1)\). The local sign is negative only for \(+-\) in this marked-first ordering. To verify the signs, the spin-half addition acts by \(z_\pm\), subtraction by \(-\partial_-,+\partial_+\) with the common positive norm factor. Contracting with the fundamental singlet gives multiplication by \([12]\), \(z_1\cdot\partial_2\), \(-z_2\cdot\partial_1\), or \([\partial_1\partial_2]\). In the middle two, \([13]=-[31]\) and \([32]=-[23]\) give the displayed signs. This agrees with sorted Wigner phases in normalizations of the [NIST 3j definition](https://dlmf.nist.gov/34.2): in the marked-first ordered triple, the monomial with the first magnetic number maximal and the third minimal has sign \((-1)^c\), the same as the single permitted term of the Wigner sum. Moving the spectator to the third slot has permutation parity \(p_v\) and restores a local factor \((-1)^{p_v(J_\mathrm{old}+J_\mathrm{new})}\). The pivotal signs of these slot changes cannot be dropped in a cycle using different faces.

Multiply the four local amplitudes, restore the positive edge normalization \(\prod_{e\in p}\sqrt{(n_e+1)/(n'_e+1)}\), and multiply by 2, the common face normalization for \(W_p\) (empty-to-single-face Haar contraction). In the stated ordered basis the six signs are \(+,+,+,+,-,+\). Equivalently the summed permutation parity correction is odd only on the fifth step; the count of marked-first \(+-\) corners is even on each step. At \(Q=0\) the six entries in order are
\[
  \frac1{12},\quad\frac16,\quad\frac16,\quad\frac1{12},
  \quad-\frac1{12},\quad\frac16.
\]
The cyclic product is \(-1/373248\). The same signs persist exactly for every even \(Q\): the local numerators are positive at \(Q=0\), increase their constituent integer factors, and \(J_\mathrm{old}+J_\mathrm{new}\) increases by \(3Q\), an even integer. The explicit numbers are independently reproduced by contracting spinor-normalized factors and by a direct magnetic-number sum of Wigner and Clebsch–Gordan coefficients.

For a completely explicit uniform lower, each constituent factor in a nonzero local numerator is at least \(u+1\); each local denominator is at most \(2(2u+5)^2\le50(u+1)^2\). The edge factors each exceed or equal \(1/\sqrt2\). Consequently every one of the six \(|F_{A_i,A_{i+1}}|\) is at least \(1/5000\), uniformly in \(Q\). At large \(Q\), two mixed marked moves have local squared amplitude tending to \(1/8\), two equal signs to \(3/8\). Three of the six transitions have two equal-sign corners, the other three have none. The absolute magnitudes thus converge to \(3/32\) and \(1/32\), respectively, and the signed cycle tends to \(-27/32^6\). Every individual phase cancels against its conjugate around the cycle, even for complex rephasings. Nor can rephasing make all six entries nonpositive, since the length is even.

## 3. Actual interacting cluster, not just a formal logarithm of a plaquette word

On the fixed cube let \(H_g=D-gF\) in dimensionless units. This is precisely \(2\kappa\) times the actual time-refined Wilson Hamiltonian, after subtracting the spatial scalar \(6g\), with \(g=2\kappa\gamma\); no kinetic label transfer is substituted for the physical time evolution. Let \(C=C(Q)\), \(P=P_C\). The electric spectrum is integral and discrete on the full Gauss space, so the circle \(|z-C|=1/2\) has free resolvent norm at most 2 for every lift. With \(\|F\|\le6\), for \(0\le g\le1/48\) its true operator resolvent is given by the norm-convergent Neumann series. The remainder after \(R_0-gR_0 F R_0\) has norm at most \(384g^2\) uniformly on the circle. The contour spectral projection \(P_g\) selects the whole actual interacting cluster, including all other states of the same energy band. For real g it is orthogonal, and its continuous identification with \(P\) is given by the polar isometry
\[
 U_g=P_gP(PP_gP)^{-1/2}.
\]
The inverse exists on \(\operatorname{ran}P\). Specifically \(E=PP_gP\) satisfies \(\|E-I\|\le192g^2\), since the projected first order has a double pole with zero integral. The projected shifted energy \(P(H_g-C)P_gP\), obtained by integrating \((z-C)(z-H_g)^{-1}\), is \(-gPFP+R\) with \(\|R\|\le96g^2\). The prefactor \((z-C)\) makes the resulting bound independent of the absolute common kinetic energy. As \(\|E^{-1/2}\|\le2\) and \(\|E^{-1/2}-I\|\le384g^2\), we obtain
\[
 \big\|U_g^*(H_g-C)U_g+gPFP\big\|\le600g^2 .
\]
The unbounded kinetic operator is only used through its resolvent and bounded isolated spectral cluster; the contour derivation is on the original physical Gauss space. For \(0<g<1/6{,}000{,}000\), this error is smaller than half of every first-order selected magnitude. Therefore the exact transported interacting cluster has a strictly negative six-cycle, uniformly over all Q. Rephasing the *transported electric basis* cannot remove it; arbitrary rotations to an eigenbasis are not prohibited by this finding. The bound uses the fixed cube norm of \(F\), not a volume-uniform interaction or the weak-coupling physical regime.

## 4. What it changes, and what it does not

The prior [negative cycle](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md) used channels of different total Casimirs. It did not exclude a sign-free approximation after averaging out nonresonant kinetic transitions. This six-face witness excludes that specific rescue: the sign already survives exact kinetic resonance and the true weak magnetic spectral identification. The [cubic dispersion resonance](2026-12-07-wilson-cubic-uniform-score-resonance.md) exhibited a noncommuting edge at a tuned finite-step clock; it did not give an intrinsically frustrated equal-Casimir cycle for the summed generator. Non-Abelian dual signs in general are not new; see [Cherrington, Christensen and Khavkine](https://arxiv.org/abs/0705.2629). No claim of exhaustiveness or scientific priority is made.

There is an important source caveat. Restricting the homogeneous signed cell \(D-g\sum_p(1-W_p)\) to **the bare** electric eigenspace makes its leading nonconstant part a scalar multiple of \(PFP\). In the diagonal basis of the first-order effective Hamiltonian that part has no off-diagonal transition. The negative cycle therefore cannot alone be turned into a stress Bohr lower, an infrared upper, a physically normalized exterior estimate, or a gap. It insists on controlled **signed** dynamics or resummation for the surviving neutral sector, not on negative thermal probabilities. All rows here can be high common energies and their weights in the full original Gibbs normalized source are not estimated. There is no small-field/rare-event/perimeter substitution, no temperature or volume interchange, and no Maxwell mechanism being mistaken for compact interaction. Old Maxwell, log-soft, hidden-state and coherent-curvature controls remain obligatory.

[Verification fixture](verify-wilson-casimir-resonant-magnetic-sign.mjs) uses independently computed magnetic-number sums, a normalized local closed coefficient and permutation calculation, exact integer energies, balanced high lifts, and checks the margin of the resolvent argument. It is not a numerical four-dimensional Yang–Mills simulation or external referee.
