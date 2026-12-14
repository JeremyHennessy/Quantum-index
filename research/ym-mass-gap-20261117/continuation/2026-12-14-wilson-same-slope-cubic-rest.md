# Same-slope Wilson stress: the cubic coefficient and an exactly dark bridge contrast

December 14, 2026 UTC · Track A C/D1 · exact base 4487812f2c9d24f39b9fd14f09928241b9aeb38c. Actual homogeneous compact SU(2) ordered Wilson Hamiltonian on fully filled even spatial tori, fixed spatial spacing. No continuum or priority claim.

**Results.** The exact two-move energy-33 reflection witness does not supply a rest-stress line between its two reflection sectors at **any** order. Their band energy distributions differ at order \(g^2\), but the original signed rest source is reflection-even. For arbitrary fixed common kinetic energy through 33 and a specified first slope, the leading cubic source is minus twice the true cubic band coefficient, including the virtual contribution from other first slopes. A two-sided spectral second-moment estimate measures \([B_s,C_s]\), where \(B_s,C_s\) are the quadratic and cubic effective matrices, not a raw cross-box entry. In the actual six-loop zero-slope sector the whole cubic operator vanishes, giving a new \(O(g^8)\) squared Bohr bound with **no lower frequency cutoff**. The two extremal six-loop slopes and special symmetry lines of the other slopes have an exact same-slope rest-source exclusion.

## 1. Physical observable, fixed-band scope and canonical cubic matrix

Set \(K=-\frac12\sum_\ell\Delta_\ell,\ H'=K+gF,\ F=-\frac12\sum_p\chi_1(U_p)\), \(V=L^3\). At spatial rest the original ordered signed normalized source is \(S_0=(2K-H')/\sqrt V\) modulo a scalar. The following uses the [real linked graph-domain normal form](2026-12-14-wilson-submagnetic-low-shells.md), \(g^{r-2}V^2\le1\), fixed \(r\ge4\), \(g>0\) small enough, and the finite first-slope spacing established through [energy 33](2026-12-14-wilson-first-order-confinement-at-33.md). The common scalar energy shift is the normal form's vacuum scalar, and \(Z_B^*\) is the full, unchanged-period shifted Gibbs partition. We use no cutoff on its other states.

Fix one bare \(\lambda\le33\), and let \(D_j\) be its first three actual kinetic-diagonal magnetic coefficients (we suppress harmless scalar coefficients throughout). Pull the exact continued physical \(\lambda\) band back using the linked unitary and its true kinetic-band polar isometry. With \(D_\lambda,Z_\lambda\) the pulled-back shifted Hamiltonian and kinetic operator, respectively, in this convention
\[
 D_\lambda=\lambda I+gD_1+g^2D_2+g^3D_3+O_r(g^4),\qquad
 Z_\lambda+D_\lambda=2\lambda I+gD_1-g^3D_3+O_r(g^4).
\]
The new cubic identity follows from \(U=e^{\mathcal A(g)}\) with \(\mathcal A=gA_1+g^2A_2+\cdots\) strictly off the kinetic diagonal. Coefficientwise, \(U^*U'=A_1+2gA_2+O(g^2)\) has no kinetic-diagonal entry through degree one. Differentiating the formal coefficients of \(U^*H'U\) yields \(U^*FU+[U^*H'U,U^*U']\). Projected to the kinetic shell the commutator starts at degree three, so the magnetic differential has coefficients \(D_1+2gD_2+3g^2D_3\) through degree two. Subtract \(g\) times those coefficients from the Hamiltonian to get the pulled-back \(K\). This is differentiation of finite coefficients, **not** a derivative bound inferred from an operator-norm remainder. The actual real remainder and the unbounded compressed kinetic error are those established by the earlier shell-contour argument; scalar changes do not affect the off-diagonal source.

For the exact continuation of the first slope \(s\), let \(P=P_s(D_1)\) and
\[
 B_s=PD_2P,\qquad
 C_s=PD_3P+PD_2(1-P)(s-D_1)^{-1}(1-P)D_2P .
\]
The resolvent is only on the complementary slopes. Its denominators have a fixed uniform separation for these finite common-energy bounds; no spacing of the eigenvalues of \(B_s\) is assumed. The inner polar isometry has first derivative \(T=(s-D_1)^{-1}(1-P)D_2P\) into the other first slopes. It yields the true reduced Hamiltonian
\[
 D_{\lambda,s}=(\lambda+gs)I+g^2B_s+g^3C_s+O_r(g^4).
\]
In \(Z_\lambda+D_\lambda\), the compression of \(g(D_1-s)\) contributes \(g^3T^*(D_1-s)T=-g^3PD_2(s-D_1)^{-1}(1-P)D_2P\); it is not free to be discarded. Thus, in matrix elements between unequal exact energies, adding a Hamiltonian multiple gives the canonical representative
\[
 S_0\equiv 2(Z_{\lambda,s}+D_{\lambda,s})/\sqrt V
       \equiv -2g^3 C_s/\sqrt V+O_r(g^4/\sqrt V).                \tag{1}
\]
Equivalence here is up to scalars and Hamiltonian multiples, not an identity of uncentered observables. This formula uses the specified polar convention; an arbitrary order-\(g\) rotation inside the fixed slope also changes the cubic coefficient and its connection term.

## 2. A quantitative test without a quadratic eigenvalue spacing

Let \(d_s=\operatorname{rank}P\). Keep only actual unequal-energy pairs with both endpoints in this exact continued slope, at the chosen momentum if desired, and let \(M_s^{(2)}=\int_{\omega>0}\omega^2\mu_{S_0,s}^{\mathrm{bal}}(d\omega)\) with the two original Boltzmann legs and the full partition. Define
\[
 Y_s=\sqrt{\,2VZ_B^*e^{B(\lambda+gs)} M_s^{(2)}\,}.
\]
For a uniform constant \(C_r'\),
\[
 e^{-C_r'Bg^2}\big(2g^5\|[B_s,C_s]\|_{\rm HS}-C_r'g^6\sqrt{d_s}\big)_+
 \ \le\ Y_s\ \le\
 e^{C_r'Bg^2}\big(2g^5\|[B_s,C_s]\|_{\rm HS}+C_r'g^6\sqrt{d_s}\big).
                                                                  \tag{2}
\]
Indeed the commutator of the Hamiltonian with the actual source has norm-normalized leading coefficient \(-2g^5[B_s,C_s]\), after multiplying by \(\sqrt V\), by (1). Its remainder is \(O_r(g^6)\) in operator norm and hence \(O_r(g^6\sqrt{d_s})\) in Hilbert–Schmidt norm. Every actual endpoint differs from \(\lambda+gs\) by \(O_r(g^2)\) and both legs are retained. Squaring the energy difference exactly packages the positive-frequency pair sum as half the thermally weighted commutator norm squared. This proves (2), not an estimate obtained by assuming a uniform diagonalization of \(B_s\). It gives an upper bound on any shell with lower edge \(\eta>0\) by dividing \(M_s^{(2)}\) by \(\eta^2\), while (1) gives the simpler uniform unweighted upper with no lower edge. It does not imply a useful bound as \(\omega\to0\) at fixed parameters. In particular a large trace of a hopping block in \(B_s\) supplies no lower for (2).

## 3. Actual energy-33 reflection witness: exact all-order darkness of its contrast

In the [ladder reflection proof](2026-12-14-wilson-same-slope-reflection-33.md), \(R\) is spatial reflection, \(u\) is in one bare box and \(Ru\) in the disjoint reflected box within the same \(s\). Let \(\Phi,\ R\Phi\) be their exact dressed true-slope states; the normal form and both polar maps are equivariant. The orthonormal states \(\Phi_\pm=(\Phi\pm R\Phi)/\sqrt2\) lie in even and odd reflection sectors. With the established \(b=\langle Ru,B_s u\rangle>0\), their exact energy expectations differ by \(2b g^2+O_r(g^3)\): reflection equates the two diagonals and the cross term is the verified quadratic bridge. This is a statement about spectral first moments, not the spacing of two nominated eigenvalues.

The spatially uniform signed rest source commutes with \(R\), as do all physical energy projectors. For any bounded spectral filters \(f_1,f_2\) in the continued band,
\[
 \big\langle f_1(H')\Phi_+,\, S_0 f_2(H')\Phi_-\big\rangle=0
\]
exactly, with no truncation in \(g\). The genuine short-time difference and the nonidentical energy distributions in these sectors therefore cannot give a scalar rest line **between** them. Other lines inside either reflection sector are not excluded.

The center sign that negates every plaquette maps \(H'(g)\) to \(H'(-g)\); it commutes with reflection in x=1 since x and 2−x have the same parity and reversing an x-link does not alter its center factor. No such commutation is needed for the all-order selection identity above. Independently, the linked coefficients obey \(D_j\mapsto(-1)^jD_j\) under the center sign, so it sends \(B_s\) to \(B_{-s}\) and \(C_s\) to \(-C_{-s}\), including the slope resolvent term. In the explicit fixed short boxes this is a check against trying to infer a summed cubic source directly from the reflected quadratic trace. It is not a proof that the genuine same-parity energy-33 commutator in (2) vanishes.

## 4. Genuine six-loop improvement at zero slope, and exact symmetry exclusions

In the fully filled torus, the entire energy-9 eigenspace consists of single fundamental six-loop traces, because the Casimir budget and Gauss degree constraints exclude other labels or disconnected loops. The verified first-order geometry is one 16-dimensional cube component per cube, plus the planar \(2\times1\) rectangles (six per unit volume). The cube's four antipodal omissions have center sign minus, and its twelve chair loops plus. The adjacency off-diagonal incidence \(A\) has \(AA^\top=4I+2\mathbf1\mathbf1^\top\). It follows that the cube zero slope lies entirely in the **positive** chair kernel, of dimension eight. The rectangles are also positive (their loop is the boundary of two faces). Thus the full \(s=0\) projection at energy 9 has rank \(14V\) and pure positive center chirality.

Under conjugation by the center sign \(C_0\) is odd on this space; hence \(C_0=0\) exactly. Equation (1) bounds any off-diagonal column by \(O_r(g^4/\sqrt V)\), on the actual band not just a free-state selection. In the original balanced Gibbs period we obtain
\[
 \mu^{\rm bal}_{9,0}((0,\infty))
       \le {C_r e^{-9B+C_rBg^2}\over Z_B^*}\,g^8,\qquad
 M_{9,0}^{(2)}
       \le {C_r e^{-9B+C_rBg^2}\over Z_B^*}\,g^{12}.
\]
Both refer **only** to pairs inside the true common zero-slope band; exact frequency width there is \(O_r(g^2)\). No low-frequency cutoff or collapsed partition is used. This gains two powers over the previous same-slope generic squared bound, with no claim about its sharpness.

For the other slopes:
- At \(s=\pm\sqrt3/2\) each **internal** momentum fiber continues exactly one true state. A rest source cannot change that momentum, so there is no positive same-slope Bohr line.
- At \(s=\pm1/2\) the three-dimensional cube factor is the standard complement to constants on four unoriented body diagonals. In coordinates it is the span of \(xy,xz,yz\) evaluated on those directions. For axis momenta \(k=(\kappa,0,0)\), the exact little group contains the independent sign reversals in \(y,z\) and their swap, making the span of \(xy,xz\) irreducible and distinct from the line \(yz\). For body-diagonal momenta \(k=(\kappa,\kappa,\kappa)\) the axis permutations give the permutation triplet, decomposing as one trivial line and one irreducible plane. At \(k=0\) the full sign permutations act irreducibly on the three distinct sign characters. These statements also hold on cubic images of those lines **inside the Brillouin zone**, without a zone-face phase assertion. In each case the decomposition is multiplicity-free. The true continuation is equivariant, so both the Hamiltonian and the scalar stress are block scalar; no same-slope line at these momenta survives even if the blocks cease to have equal energies. At generic interior momenta the two triplets still carry unpaid same-slope source weight.

## 5. Verification, comparison and next question

The [fixture](verify-wilson-same-slope-cubic-rest-2026-12-14.mjs) checks 128 exact rational nested-coefficient entries (with nonzero slope-rotation contributions), independently enumerates all 16 physical cube loops with their center signs, reconstructs the actual incidence rank and verifies the body-diagonal representation. Small rational matrix checks corroborate the exact analytic coefficient proof, not substitute for it. [Bravyi–DiVincenzo–Loss, inverse commutator (3.6)–(3.7)](https://arxiv.org/pdf/1105.0675#page=16) and the [lattice-gauge signed resolvent comparison](https://escholarship.org/content/qt5bs6g1xk/qt5bs6g1xk.pdf#page=12) supply established perturbative machinery. The physical tests here have exact common kinetic and first-slope labels, original source normalization, and both original Boltzmann legs; no scientific priority claim follows.

No all-hot fixed-period weight, fixed physical separation, complete renormalized stress, inverse-5/2, null exclusion or dense common threshold is established. Local dark channels and higher-order signed selection can coexist with Maxwell, logarithmically soft continua and hidden states; no inference of mass generation follows. The decisive positive test, if continuing this route, is a nonzero or quantitatively controlled \([B_s,C_s]\) **within a single true same-reflection and momentum sector**, or a genuinely different calibrated absolute physical-scale source bound. The reflected quadratic trace cannot perform that test.
