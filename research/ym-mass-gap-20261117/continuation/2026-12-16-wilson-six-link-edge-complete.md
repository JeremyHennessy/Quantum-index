# Full signed intra-band exclusion on the open six-link Brillouin edge

December 16 UTC · Track A D1 · actual homogeneous compact SU(2) Wilson Hamiltonian, periodic cubic even L≥8, V=L³, fixed spatial units after the ordered Hamiltonian time limit. No continuum claim.

The [open-edge doublet result](2026-12-16-wilson-six-link-edge-doublets.md) left a four-copy two-dimensional isotype. Its exact quadratic multiplicity matrix has four distinct roots for every allowed input k=(t,π,π), 0<t<π. It follows that the **complete** uniform signed source has no positive transitions inside the entire fourteen-state zero-first-slope group for \(0<\omega<c_*g^2 m(t)\), with \(m(t)=\min(\sin t,\cos^2(t/2))\), on \(gV^3\le c_{**}m(t)\). The two-dimensional irreducible carriers still give exact degeneracy, not positive Bohr lines. The result is pre-Gibbs, for both states in this group only.

## Finite Wilson coefficients, including the common adjoint channel

Retain \(c=1/96\), and subtract the common extensive shift \(-(\#\mathrm{faces})/24\). Let D be the rectangle diagonal and B the diagonal in any one normalized local single-sign cube slot. Omitted short axis j and local sign axis i≠j label the latter. The local cube mixing between the two j choices at the same i is \(e=1/12\). The exact coefficients are
\[
 D=-1/42,\qquad B=7/192,\qquad a=B-D=27/448 .
\]

Here are reproducible summation details. A disjoint face has resolvent denominator −6 and squared amplitude 1/4. For a diagonal insertion through a face incident in one, two, or three links, the nonzero spectral overlaps \((9-K,\text{weight})\) are, respectively,
\[
 \{(-7,3/16),(-3,1/16)\},\quad
 \{(-8,3/16)\},\quad
 \{(3,1/16),(-9,3/16)\}.
\]
In the two-link case the remaining 1/16 lies at denominator 0 and is excluded by the reduced resolvent. The rectangle incident-face multiplicities are (18,0,2); the chair's are (14,2,2). For the single-sign diagonal within fixed j, the additional weighted same-cube off-diagonal pairs cancel: the six unoriented pairs contribute zero after the signed sum, separately at denominators +3 and −3. For coupling between j≠h under the same sign axis i, the 16 ordered slot pairs have one unordered face witness each. Equal i bits give 4/6 fundamental supports with one shared doubled link; opposite i bits give 6/8 with no common doubled link. The overlap in both orders is 1/16. In the shared doubled channel the overlap after projecting that link to spin zero is also 1/16: the spin-one overlap is *zero*, not discarded by a label cutoff. The 6-edge fundamental component at energy 9 lies in the removed band. Hence the values are +1/48 for equal i bits and −1/48 for unequal bits, giving \(e=16(1/4)(1/48)=1/12\) on the normalized signs.

[Executable finite verification](verify-wilson-six-link-edge-complete-2026-12-16.mjs) enumerates all candidate face/loop matches. It computes each overlap by exact quaternion cubature after a spanning-tree gauge fixing, with separate Haar copies of each shared doubled edge when projecting it to spin zero. The four positive coordinate quaternions integrate every even degree-two factor, and the 24 Hurwitz units integrate homogeneous degree four: coordinate fourth moments are 1/8, mixed even fourth moments 1/24, and odd multiindices vanish. Degrees one or three never occur for a retained witness; parity guarantees even total degree on every link, including the independent copies. All trace products in doubled-integer quaternion coordinates are integers; the fixture rejects unsafe integer sums and requires the reported dyadic weights to multiply back exactly to the integer numerator. Möbius inversion in the projected slots gives precisely the remaining adjoint subsets, each adjoint adding 4 to K. The resulting diagonal sums use a common exact integer denominator. The incident-face list with one-cell padding is exhaustive since every tested incident face shares a link with the source. For distinct same-cube loops the parity witness faces are inside their hull: a pair of faces sharing one edge exposes three edges of each face, including all its vertices; disjoint faces are fully exposed. Periodic seams do not add distinct witnesses for L≥8. This verifies the nonzero and zero coefficients rather than assuming a graph Laplacian.

## The four-copy block and frequency estimate

In the N-weight \(\chi_z\) line of the two-dimensional irrep (the y/z swap gives the other line), take the rectangle long-direction difference and sum with short axis y, then the two cube sign slots with i=z and j=y,x in that order. After subtracting D and a harmless rephasing, the difference is exactly dark at quadratic order. The other three span
\[
 M(t)=
 \begin{pmatrix}
 0 & b(t)&0\\
 b(t)&a+c(1+\cos t)&e\\
 0&e&a
 \end{pmatrix},
 \qquad b(t)=2\sqrt2\,c\cos(t/2).
\]
This is the [rectangle Bloch coupling](2026-12-16-wilson-six-link-bloch-mixing.md) to the sign-z slot with j=y only, together with the [exact cube hops](2026-12-16-wilson-six-link-edge-doublets.md). The diagonal additions \(\cos t+1\) and \(0\) are respectively \(\cos k_x-\cos k_z\) and \(\cos k_y-\cos k_z\). No even local cube slot belongs to this N weight.

The irreducible real Jacobi matrix has simple spectrum for 0≤t<π (use the eigenvector first-coordinate recursion). Its determinant is \(-a b(t)^2\); hence the dark root 0 does not collide for t<π. At t=π the three Jacobi roots remain simple: 0 and \(a\pm e\), nonzero since \(a\ne e\). Thus the three roots are separated by a strictly positive absolute constant on [0,π] by continuity and compactness. If their magnitudes are bounded above by \(M_0\), the determinant also bounds each distance to the independent dark root below by \(a b(t)^2/M_0^2\). Together the four quadratic roots have spacing at least a fixed constant times \(\cos^2(t/2)\). The order is sharp for this quadratic block near π, since the other two Jacobi roots converge to \(a\pm e\ne0\). It is not asserted to be sharp for the complete source as a function of g or t.

Apply the equivariant two-stage true-band transport with norm remainder \(O(g^3 V^3)\). Weyl pays at most twice this remainder on within-isotype spacings. With the corresponding small \(gV^3\) condition, combine the four-root bound and the earlier doublet bounds. Schur selection forbids all cross-isotype transitions, and no strictly positive transition lives inside an exact repeated carrier eigenvalue. This proves the restriction for the complete signed mark. Separately the two-stage quadratic cancellation \(2gW^0+4(H^0-9I)=O_L(g^3)\) from the [true rest-band calculation](2026-12-16-wilson-six-link-rest-isotypes.md) uses only \(AP_0=0\), so holds also in this edge fiber; it does not prove that any remaining nonzero-frequency line has nonzero amplitude. A cubic calculation would be necessary if that amplitude, rather than a low-frequency exclusion, is the next target.

This closes the entire open edge of the specified finite kinetic band, not a generic momentum, another band, fixed physical coupling or the trace moment. The bound can shrink with both momentum and refinement; generic neutral transmission, massless comparators and hidden physical states remain. [Münster](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf) supplies strong-coupling effective-transfer context, not priority or a continuum implication. Leave this narrowly scoped edge: the next decisive check is whether the generic-fiber dark rectangle degeneracy survives in the *signed* source, or a pivot to an estimate that does not require a separate analysis of every momentum.
