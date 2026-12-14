# Arbitrarily near-homogeneous electric Wilson weights permit a soft signed rest line

December 14, 2026 UTC · Track A D1/C · exact base 08a9e186ab35ff410bca80d9766c31fa3521591a. Actual ordered time-continuum compact SU(2) Hamiltonian. Research-only negative control.

**Result.** For every prescribed electric relative tolerance \(\epsilon>0\) there is a fixed open \(3\times2\) graph and a sufficiently small **fixed common positive magnetic weight** \(u\) such that a family of its actual electric weights, all within relative tolerance \(\epsilon\) of the homogeneous weights, has a genuine positive rest Bohr line with frequency tending to zero and nonvanishing original-period full signed-stress weight. The physical vacuum gap stays uniformly positive. No electric coefficient diverges or vanishes, no plaquette coupling changes during the limit, and the effect survives at fixed graph size. This rules out uniform suppression on arbitrarily small open electric parameter neighborhoods in this thermal, ordered setting. It does **not** rule out an identity requiring exactly homogeneous couplings, a joint limit with \(u\to0\), or the continuum vacuum mass gap.

## 1. The graph, signs and the entire kinetic shell

Take six elementary adjacent squares arranged in three columns and two rows, with open boundary. Use the gauge-invariant compact physical space and the [ordered Wilson/Kogut–Susskind Hamiltonian](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395). The reference \(K=-\tfrac12\sum_e\Delta_e\) uses Haar unit quaternions: the fundamental edge contributes \(3/2\). Write \(A_i=\chi_1(U_i)\), \(V_i=A_i/2\), \(W=\sum_i V_i\). Each square has magnetic coefficient \(u\), so \(V_{\rm mag}=u(6-W)\).

The exact energy-six space of \(K\) is \(P=\operatorname{span}\{A_i:i=1,\ldots,6\}\). Indeed a nonempty Gauss network has no occupied vertex of degree one, hence contains a cycle. The grid has girth four; exactly energy six means precisely one elementary four-cycle with four fundamental edges and its one trivalent-free contraction. Heavier labels or more edges cost strictly more, and the empty vacuum is one-dimensional. Normalized Haar orthogonality of the six different edge supports gives unit basis. No charged ambient state is included in this shell.

Denote the horizontal and vertical mirror permutations by \(R_x,R_y\) on the plaquettes and on the whole physical link space (link orientation reversal is unitary, and SU(2) traces of inverses agree). Each square has one unique *exterior horizontal edge* \(e_i\) on the top or bottom of the whole array. Let \(D\) be the sum of the electric generators \(-\Delta_{e_i}/2\) over the two middle-column exterior edges. Let \(L\) be the signed sum on the four corner exterior edges with coefficients \((+,-,-,+)\) on (left top, left bottom, right top, right bottom). Thus \(D\) is even under both mirrors and \(L\) is odd under each. These are actual edge operators, with \(0\le D\le K\) and \(|L|\le K\) on the joint kinetic domain. Set
\[
 H_{\eta,u,t}=K+\eta u^2 D+tL+u(6-W),\qquad S=K+\eta u^2D+tL-u(6-W).
\]
The conditional smallness of \(\eta u^2,t\) changes only those specified microscopic electric coefficients. The magnetic action and the observable are tied as written. All positive periodic weights below refer to \(H\), never to an independently reweighted mark.

## 2. Original Haar effective matrix, without energy-band guesses

Let \(R=Q(6-K)^{-1}Q\), \(Q=1-P\), and \(M=PWRWP\). Independent sign flips of each exterior horizontal edge flip just its plaquette trace; these operations commute with \(K\). They give \(PWP=0\). They also imply that a diagonal entry of \(M\) sums only matching mark labels and an off-diagonal entry \(i,j\) has only the two choices of mark labels \(i,j\) and \(j,i\).

The normalized self product \(V_iA_i=(1+\chi_2(U_i))/2\) has squared weights \(1/4,1/4\) at energies \(0,16\). For adjacent distinct faces \(V_iA_j\), conditional Haar averaging over the common link gives one-quarter of the exterior rectangle character, squared weight \(1/16\) at energy \(9\); the orthogonal product is adjoint on the shared link, squared weight \(3/16\) at energy \(13\). To see the first coefficient, take \(A_iA_j=4\Re(aq)\Re(q^{-1}b)\) on the common Haar \(q\). Its mean is \(\Re(ab)\); multiply by \(1/2\) for \(V_iA_j\), so it is a quarter of the rectangle character. The fundamental squared has only trivial and adjoint shared-link labels, and the six exterior edges remain fundamental. For nonadjacent faces the loops share no edge and the product has weight \(1/4\) at energy 12, including when they touch at a vertex. Thus
\[
 m_{\rm self}=1/60,\quad m_{\rm adj}=-1/21,\quad m_{\rm far}=-1/24,\quad
 k=1/24+m_{\rm adj}=-1/168.
\]
For off-diagonals the shared vacuum term contributes \(1/24\) and the product contributes \(m_{\rm adj}\) or \(m_{\rm far}\); other self excitations are orthogonal by their exterior edge labels. The nonadjacent terms cancel exactly. In the diagonal, each extra neighbor replaces \(m_{\rm far}\) by \(m_{\rm adj}\), also giving \(k\). Relative to the common corner value \(a=m_{\rm self}+2m_{\rm adj}+3m_{\rm far}\), the two middle faces therefore have diagonal increment \(k\); the only off-diagonal entries are \(k\) on actual adjacent pairs. This reconstructs the earlier [strip Haar calculation](2026-12-12-wilson-signed-hot-detuning.md) on the different six-face incidence graph, with no thermodynamic approximation.

To pass from this finite matrix to **true** eigenvalues, subtract the scalar \(6u\) from \(H\) at \(t=0\), and use the exact isolated Riesz rank-six cluster of \(K+\eta u^2D-uW\). Relative boundedness on the common kinetic domain and separated resolvent contours give analytic projections and a canonical graph isometry \(J\) from \(P\). Uniformly for bounded \(\eta\),
\[
 J^*(H-6u)J=6I+u^2(M+\eta PDP)+O(u^4),\qquad
 J^*WJ=-2u M+O(u^3),
\]
including derivatives in \(\eta\). For the second relation, the first complement component of \(J\) is \(-u RWP\), and the original two legs give \(-2uPWRWP\). Flipping all six exterior edges conjugates the scalar-subtracted Hamiltonian from \(u\) to \(-u\), sends \(W\) to \(-W\) and is \(-I\) on \(P\), so the effective expansion is even and the \(W\) compression odd. In particular this is not a derivative taken on a moving crossing. The compression describes exact analytic eigenvectors/eigenvalues in the selected cluster; the full Hamiltonian and all other energies remain in Gibbs.

## 3. The reflection-protected crossing near homogeneous electric weights

On \(P\), \(D\) is \(3/2\) on either middle face and zero elsewhere. Set \(\delta=k+(3/2)\eta\). The reduced matrix after subtracting \(aI\) is a three-point horizontal path with links \(k\) and central diagonal \(\delta\), plus the two-row adjacency link \(k\). In horizontal odd parity the horizontal eigenvalue is zero. In horizontal even parity, taking the normalized equal end vector and the center, the block is
\[
 \begin{pmatrix}0&\sqrt2 k\\ \sqrt2 k&\delta\end{pmatrix}.
\]
Add \(+k\) for vertical even, \(-k\) for vertical odd. At \(\eta_0=1/126\) one has \(\delta=-k\) and the two even horizontal eigenvalues are \(-2k,k\). The upper even-horizontal, even-vertical mode and the odd-horizontal, odd-vertical mode both have total eigenvalue \(a-k\). The remaining values relative to \(a\) are \(-3k,2k,0,k\), all distinct from this two-mode crossing. Take leading normalized vectors in column-then-row order
\[
 \psi_0=(1,1,-2,-2,1,1)/\sqrt{12},\qquad
 \phi_0=(1,-1,0,0,-1,1)/2 .
\]
They lie in different exact reflection sectors \((+,+)\) and \((-,-)\). \(\langle D\rangle_{\psi_0}=1\) and \(\langle D\rangle_{\phi_0}=0\), so the derivative of their reduced eigenvalue difference in \(\eta\) is exactly one. Each reduced branch is simple in its own parity sector; apply the real implicit function theorem to the exact branch difference divided by \(u^2\). This gives a genuine rank-two equality at \(\eta_*(u)=1/126+O(u^2)\), \(t=0\), with other low modes separated by gaps of order \(u^2\). Fix one nonzero sufficiently small \(u\) and this exact \(\eta_*(u)\) from here on. The corresponding normalized even-even and odd-odd eigenvectors \(\psi,\phi\) continue the stated \(\psi_0,\phi_0\). The equality is not inferred from the leading compressed eigenvalue overlap alone.

The complete signed response distinguishes them. In the leading states, equality of \(M+\eta_0D\) implies \(\Delta\langle M\rangle=-\eta_0\), where \(\Delta\) is even-even minus odd-odd. The actual \(W\) compression then gives
\(\Delta\langle W\rangle=2u\eta_0+O(u^3)\).
Consequently the diagonal contrast of the full original signed \(S\) at the exact crossing is \(4\eta_0u^2+O(u^4)\), since \(S=H-2V_{\rm mag}\) and the two eigenenergies are equal. Off-diagonal \(S\) between the parity states is zero at the crossing, not because they lack a stress contrast but because their parities differ.

## 4. A bounded symmetry breaking releases the actual soft line

Use \(t>0\) to break the two mirrors using \(L\), keeping \(u,\eta_*(u)\) fixed. The exact crossing compression of \(L\) has both diagonals zero by parity. Its off-diagonal tends to
\[
 \langle\psi_0,L\phi_0\rangle=(3/2)/\sqrt3=\sqrt3/2.
\]
This follows by acting on the four literal corner exterior-edge labels; \(L\phi_0\) is supported on those four equally signed corners. On the full physical cluster the entry \(b_u=\sqrt3/2+O(u^2)\) is nonzero. \(L\) commutes with \(K\) and has no \(P,Q\) block, so the graph norm bound and \(O(u)\) complement vectors justify that error despite unboundedness. Analytic relative-bounded perturbation at fixed \(u\) gives two actual eigenenergies with
\[
   \omega(t)=2|b_u|\,t+O_u(t^2)>0 .
\]
The normalized eigenvectors tend to the normalized sum and difference of \(\psi,\phi\). The form \(\langle +,S-\rangle\) at nonzero frequency equals the bounded \(-2V_{\rm mag}\) off-diagonal, so convergence of its matrix element does not require any unproved unbounded source limit. Its magnitude tends to \(\tfrac12|\Delta\langle S\rangle|=u^2/63+O(u^4)>0\). Exact contact and plateau subtraction cannot remove these positive transitions at \(t>0\).

For every electric relative tolerance \(\epsilon\), take \(u>0\) small enough that \(|\eta_*(u)|u^2<\epsilon/2\) and choose \(t\downarrow0\) with \(t<\epsilon/2\). All microscopic electric coefficients stay within relative tolerance \(\epsilon\) of the reference and uniformly positive. There is a common positive vacuum gap by minmax: the kinetic vacuum is simple, the next kinetic energy is bounded below by \(6(1-|t|-|\eta_*u^2|)\), and \(0\le V_{\rm mag}\le12u\). At any fixed original period the full compact Gibbs partition is finite and converges as \(t\to0\) by per-eigenvalue continuity and a summable uniform lower rotor comparator. Both common thermal energies are retained. Thus the line's original midpoint weight has a positive limit. The one-sided Gibbs convention gives the same limit. Every positive inverse-\(\omega\) moment lacks a uniform bound along this family at that fixed period. The limiting exact \(t=0\) degeneracy is static; the claim is about the real positive lines for \(t>0\). Cooling at fixed volume and then taking a physical limit could remove this thermal sector and is not refuted.

## 5. What this newly excludes

The [earlier bounded-electric reflection crossing](2026-12-13-wilson-bounded-electric-reflection-crossing.md) already kept two equal positive magnetic strengths and bounded the electric box \([1/2,14]\), near a strongly inhomogeneous electric center. The present new part is **arbitrarily small relative electric inhomogeneity** around unit weights, using the exact six-plaquette mirror sectors and a first-order electric mixing bounded away from zero as \(u\downarrow0\). The [prior fixed-magnetic heavy-bridge construction](2026-12-13-wilson-heavy-bridge-fixed-magnetic-crossing.md) and its [rescaled reconstruction](2026-12-14-wilson-heavy-bridge-resonant-rest.md) are distinct from this proof and require an unbounded electric hierarchy. No priority claim is made for the Hamiltonian, effective low cluster methods (compare [Münster's original effective transfer work](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf)), or compact perturbation theory.

This falsifies replacing the exact homogeneous hypothesis by arbitrarily tight but open coefficient proximity **at a fixed positive magnetic weight**. It does not imply a bad line at exactly uniform coefficients, and the computed signed amplitude itself tends to zero if \(u\downarrow0\). The scalar rest channel here is not the complete normalized four-dimensional stress. No continuum, annular inverse-\(5/2\), or common dense threshold claim follows. A viable next mechanism must use exact uniform dynamics or a quantitative joint frequency/perturbation bound with the correct original normalization and cooling, not a still tighter fixed relative tolerance.

[Independent checker](verify-wilson-near-homogeneous-electric-reflection-crossing-2026-12-14.mjs) enumerates all 2,380 four-edge candidates and finds precisely six vacuum-adjacent kinetic cycles. It checks the six rational eigenvectors and orthogonality (51 equations), 72 exact reflection covariance entries, the squared actual leading mixing \(3/4\), and 36 finite two-level readouts. These verify the finite exact coefficients; the Riesz and Gibbs arguments give the actual compact result.
