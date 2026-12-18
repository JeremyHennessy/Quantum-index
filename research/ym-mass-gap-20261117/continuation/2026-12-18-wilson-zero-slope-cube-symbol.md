# Complete actual zero-slope quadratic Wilson symbol and diagonal-axis stress sectors

December 18, 2026 UTC · Track A/C–D1. The remaining same-cube entries are now fixed in the actual compact SU(2) strong-electric zero-slope quadratic matrix, completing its finite-range Fourier symbol. Along each body-diagonal line of state momenta, both one-dimensional spatial symmetry types have two quadratically separated interacting levels. In particular the flat rectangular sign sector does not have an unresolved quadratic degeneracy there. The five-copy two-dimensional symmetry sector along those lines, the generic higher-order flat dispersion and the physical limit are not paid.

## 1. Same-cube entries without dropping common adjoint channels

Keep the [original reduced-resolvent convention](2026-12-18-wilson-six-loop-quadratic-diagonal.md) \(P W R W P\) at free energy \(9\), with \(K=-\frac12\sum_e\Delta_e\), \(W=\sum_p\chi_p/2\), \(R=(9-K)^{-1}\) only off the full bare cluster, and scalar vacuum subtraction. [Kato transport](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122) underlies the actual Hamiltonian expansion. All following coefficients are quadratic, with the original Gauss space and no approximate transfer substituted.

For two adjacent-omission six-loops in one fixed cube, the finite geometry is determined by two faces whose XOR equals the loops' XOR. Each witness exposes at least three edges of each face, so both are faces of the same cube. Exhaustion by edge-set lookup, verified in the linked fixture, gives precisely one unordered witness for each of the 132 ordered distinct chair pairs:
\[
\begin{array}{c|c|r|c}
\text{omitted directions}&\text{intermediate lengths}&\text{pairs}&\text{quadratic entry}\\\hline
\text{different, equal shared transverse sign}&4,6&48&1/48\\
\text{different, opposite shared transverse sign}&6,8&48&-1/48\\
\text{same}&4,8&24&0\\
\text{same}&6,6&12&0 .
\end{array}
\]
A length-six parity support by itself does **not** allow deletion by the \(K=9\) projector; doubled links could carry spin 1 and raise the energy. In the \(4,6\) family there indeed is a common doubled edge for both orders. Nevertheless each loop/face overlap is one connected path, with at least one of its doubled links not doubled in the opposite product. Parity makes that link absent in the opposite product, so the Haar projection is a singlet there. Along the complete doubled path both factors depend on one path holonomy and its spin is constant over the links. Therefore the forced singlet on one link also fixes the common doubled link to spin zero. The remaining families obey the same path/singlet test. In nonresonant orders the reduced contour is a single loop; each projected product is \(\chi/4\), giving \(1/16\) overlap. Thus the surviving four/eight-link denominators are \(3,-3\), the six-link term is removed, and the table follows. This argument is why the potential common spin-1 channel is not merely assumed away.

Label an omitted edge by direction \(t\), signs \(s_i,s_j\) in the other axes, and denote a second chair by \(t',s'_i,s'_j\). Diagonal entries are \(7/192\). For \(t\ne t'\), the entry is \(s_\ell s'_\ell/48\) with \(\ell\) the shared transverse coordinate; for distinct chairs of the same \(t\) it is zero. The matrix therefore acts on normalized odd sign characters by swaps of the two directions transverse to each \(\ell\) with coefficient \(1/12\), besides the shared diagonal. In particular, on the cubic polar \(T_{1u}\), the swap is symmetric, giving \(23/192\); on the twisted polar \(T_{2u}\), antisymmetric, giving \(-3/64\). On the cube \(E_g\) direction constants the new off-diagonal signs sum to zero, leaving \(7/192\).

## 2. The complete quadratic symbol and exact Γ data

The actual zero-slope Fourier matrix is now specified for every lattice momentum: rectangular diagonal \(dI_6\), \(d=-1/42\); [mixed rectangle–cube entries and phases](2026-12-18-wilson-rectangle-cube-flat.md); the same-cube matrix just derived; and the [inter-cube symbol](2026-12-18-wilson-neutral-cube-hopping.md), projected to the eight-dimensional cube kernel. These are exact original-Wilson coefficients at fixed box, not an all-order effective Hamiltonian. At \(\Gamma\) the inter-cube \(E_g\) term is \(1/48\), so the previously unspecified cube entry in its three-copy matrix is \(11/192\). Its three exact eigenvalues are \(d\) and
\[
 d+\frac{109\pm\sqrt{18153}}{2688}.
\]
This agrees with the earlier independent min–max separation, but now gives an exact identified coefficient.

## 3. Body-diagonal sectors: no internal unresolved quadratic split in A1 or A2

For \(k=(q,q,q)\), coordinate permutations \(S_3\) preserve the momentum, and no anchor phase occurs because the cell minima commute with pure permutations. Use \(A_1,A_2,E\) for the trivial, sign, and standard \(S_3\) representations. Restricting the cubic decomposition gives \(2A_1+2A_2+5E\); the rectangle contributes \(A_1+A_2+2E\), and cube kernel \(A_1+A_2+3E\). These components are exact for the true continued Hamiltonian and homogeneous rest mark: the spectral projections and parallel transports intertwine the original symmetries at these momenta. Signs of coordinates map the other spatial body diagonals to this one.

The cube \(A_1\) comes from the equal-component vector of the polar odd triple; cube \(A_2\) comes from the equal-component vector of the sign-twisted odd triple, with the direction-pair sign convention. Each is the only cube copy of that type. The inter-cube operator contributes zero to each: its \(R_i(q)\) phase has even part \(\cos q\) times a sign flip and odd part with zero expectation on the odd sign subspace. At fixed omitted direction the two remaining sign characters in either of these vectors have equal magnitudes and opposite flip eigenvalues; thus each diagonal expectation vanishes. Symmetry reduces this expectation to the whole respective one-dimensional cube block.

The rectangle \(A_2\) lies wholly in the dark short-axis pair differences; its mixed entry vanishes. For \(A_1\), the normalized active rectangle vector is uniform across the three short axes. In the cube phase vector its odd components along the six transverse characters have equal coefficient magnitude \(|\sin(q/2)\cos(q/2)|/\sqrt3\) before the factor \(\sqrt2/48\); their sum contracts with the normalized cube \(A_1\), so the mixed entry has magnitude \(|\sin q|/48\). Accordingly the quadratic matrices in these two symmetry types are respectively
\[
 \begin{pmatrix}d & z_q\\ \overline z_q&23/192\end{pmatrix},\quad |z_q|=|\sin q|/48,
 \qquad
 \begin{pmatrix}d&0\\0&-3/64\end{pmatrix}.
\]
Their respective coefficient spacings are at least \(193/1344\) and exactly \(31/1344\), for every \(q\). Those spreads already exist before considering higher-order terms. Thus for sufficiently small \(u\) each strict positive rest transition within these types is paid in the original dissipative inverse fifth by the [quartic even source subtraction and KMS estimate](2026-12-18-wilson-six-loop-center-even.md). Cross-type transitions are exactly forbidden. This is a genuine extension away from \(\Gamma\), but a body-diagonal line is not positive volume in the Brillouin zone. It does not remove the generic center multiplicities or settle the stress source in the five-copy \(E\) sector. No weak physical, forward, or mass-gap claim.

[Exact local cube and character fixture](verify-wilson-zero-slope-cube-symbol-2026-12-18.mjs) performed 976 checks including the forced singlet geometry and exact odd swap eigenvalues. The analytic coefficients, finite-period source and symmetry—not floating-point levels—give the bounds.
