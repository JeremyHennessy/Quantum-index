# A certified finite plaquette-slot detector for a grade-four source section

**2026-11-30. Exact linear algebra for a constructive alternative with the same radial label data. It is not identified with the particular section chosen in the pinned Wilson run.**

The [canonical energy direction](2026-11-30-pinned-su2-trace-canonical-jet.md) and [positive separated calibration](2026-11-30-projective-trace-off-grid-calibration.md) leave the actual signed source response as the problem. This pass removes one nonconstructive finite-dimensional choice from constructing an alternative grade-four section. It does not remove the need for a true signed comparison on the same history.

## Source audit: what is chosen, and what can be constructed directly

At the exact revision, [Next/FOUNDATIONS/Primary.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean#L81-L94) chooses a single section from its builds existence proof. [Integrated.lean](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Integrated.lean#L216-L219) routes that proof through G01–G07. G03 selects a finite family of transported plaquette-curvature slots whose linearized readings distinguish radial jets. G04 supplies a left inverse, G05 takes a Taylor polynomial of inverse recovery and substitutes it into the labels, and G06 symmetrizes onto a finite link stencil. A proof that some stencil works does not identify the slot table of the selected section. Reading [Work/G09](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G09.lean#L3-L14) also confirms its scale attenuation only propagates an already matched, budgeted Duet; it does not compute the difference of two choices or control arbitrary physical-time separation.

For weight through four the radial potential has homogeneous degrees 1, 2, and 3. In one color coordinate let \(A=(A_0,\ldots,A_3)\) be this vector polynomial, with \(x\cdot A(x)=0\). Use the same linearized slot read as [Source/Drops](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Drops.lean#L66-L101) and [Work/G03](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Work/G03.lean#L108-L134): oriented edge integrals around a unit plaquette, after stripping common color transport convention and linearization. By Stokes it is the unit-square average of \(\partial_i A_j-\partial_j A_i\), a polynomial of total degree at most two in the basepoint.

## An explicit 90-slot menu, with a certified 71-slot subfamily

For each plane \(0\le i<j\le3\), take the unit plaquette at each of the 15 basepoints
\[
 0,\quad e_k,\quad 2e_k,\quad e_k+e_l\ (k<l).
\]
These points are unisolvent for total-degree-at-most-two polynomials: 0 reads the constant, the two axial values together with 0 read each linear and axial quadratic coefficient, and their pair sums read the six cross coefficients. Thus if every selected plaquette reading is zero, all six averaged curl polynomials vanish identically. The averaging map on degree-at-most-two polynomials in each plane is triangular by total degree with identity on the diagonal (translate and integrate a polynomial); therefore all raw curls vanish. A curl-free polynomial obeying the radial constraint is zero: for each homogeneous potential term \(A^{(k)}\),
\[
 0=\partial_i\!\left(\sum_j x_j A^{(k)}_j\right)
 = A^{(k)}_i+\sum_j x_j\partial_i A^{(k)}_j
 = (k+1)A^{(k)}_i .
\]
The proof is per color, so holds independently in all three adjoint coordinates.

There are 136 coefficients per color (four components, monomials of degrees 1–3); the radial constraints have rank 65. Indeed homogeneous multiplication \(A\mapsto x\cdot A\) is onto in each degree 2, 3, 4, since each monomial has a factor of some \(x_i\). The remaining rank 71 is also realized by an explicit row subfamily. Number the 90 slots from 0 in basepoint order \(0,e_0,2e_0,e_1,2e_1,\ldots,e_3,2e_3,e_0+e_1,\ldots,e_2+e_3\), with unordered planes in lexicographic order within each basepoint. Use slots:
\[
\begin{gathered}
0\text{–}29,\quad31\text{–}41,\quad44,\quad46\text{–}59,\quad61\text{–}65,\quad
68,\ 70,\ 71,\ 74,\ 75,\ 76,\ 77,\ 82,\ 83,\ 89.
\end{gathered}
\]
For replay, rows have columns \((\mu,\alpha)\) with \(|\alpha|\in\{1,2,3\}\). A radial row for monomial \(\gamma\) has entry \(1_{\alpha+e_\mu=\gamma}\). A slot row is the signed sum of the four edge integrals of \(x^\alpha\) for component \(\mu\), multiplied by 12 to clear all denominators up to degree three. Exact modular elimination over 1009 and 1013 gave the same greedy row list, rank 65 for the radial rows and rank 136 after the 71 slot rows. Nonzero rank modulo either prime proves full rational rank. Analytic rank of the larger 90-slot menu follows without numerical arithmetic from the unisolvence proof.

This is a reproducible detector for developing and checking an explicit alternative section and its transfer. It does **not** evaluate the particular chosen \(P=\mathrm{SectionData.evaluate}(e)\), or license substituting this detector into the pinned run. A same-history comparison would still need exact matched birth, signed transports, zero reference coordinate and relative marked estimates, or a direct evaluation of the actual chosen source. There is no claim on the mixed numerator, physical decay or the mass gap.
