# The remaining six-link rest block has three separated quadratic branches

December 16 UTC · Track A C/D1 · exact homogeneous compact SU(2), ordered Hamiltonian, periodic even \(L\ge8\), fixed spatial regulator. This resolves the remaining multiplicity from [the six-link rest isotype calculation](2026-12-16-wilson-six-link-rest-isotypes.md) **in the zero crystal-momentum, zero-first-slope group only**.

In that group's repeated two-dimensional even cubic irrep, the actual second-order Hamiltonian on its three-copy multiplicity space has, in an orthonormal copy basis,
\[
 \begin{pmatrix}
 D_L&0&b\\
 0&D_L&0\\
 b&0&C_L
 \end{pmatrix},\qquad b=\sqrt{2}/48.
\]
Here \(D_L\) and \(C_L\) are the respective common diagonal rectangle and cube coefficients, not assumed equal. Their difference is bounded uniformly in \(L\). Consequently all three quadratic eigenvalues are separated by an absolute constant. On the genuine true Wilson band there is therefore **zero signed positive rest weight for \(0<\omega<c_1g^2\)** between states of this entire group if \(0<g\le c_2 V^{-3}\), with \(V=L^3\) and absolute constants. This is at one momentum and with both states in the specified group. Neither all momenta, other groups nor the physical weak-continuum scale are included.

## 1. Exact cross entries from two ordered face insertions

Work in the bare \(K=9\) loop space. The coefficient is \(C_2=PWRWP\) with \(R=(1-P)(9-K)^{-1}(1-P)\), \(W=\sum \chi_1(U_p)/2\). Fix the rectangle \(A\) from \((0,0,0)\) to \((2,1,0)\) in the \(xy\) plane, long along \(x\). For a distinct target, center parity demands the same mod-two boundary as the two face insertions. The witnesses must be distinct, and the two loops must share at least two edges (the size of the symmetric difference is at most eight). Thus all target loop anchors are in the bounded enlargement about the marked rectangle. Both witnessing faces lie in the union-coordinate hull of the two boundaries: if they share an edge, the three exposed edges of each still contain all its vertices. This justifies enumerating the fixed integer anchor range \([-2,3]^3\) for targets and faces in [the deterministic geometry fixture](verify-wilson-six-link-rest-block-2026-12-16.mjs). All cases with a shared edge on a periodic seam lift into this same neighborhood: the union is contractible within its coordinate spans before wrapping at \(L\ge8\). Periodization adds the indicated translated entries rather than introducing new long witnesses.

Exact edge-set comparison gives the following, with one unordered witness per target:

| Target | Pairs of ordered intermediate fundamental support sizes | Number |
|---|---|---:|
| Distinct rectangle | 4 and 8 | 6 |
| Cube loop | 4 and 8 | 12 |
| Cube chair | 4 and 10 | 4 |

There is no shared doubly occupied link between the two products in any order. Thus every edge doubled in either product is forced into the trivial representation by the other one. For size four or eight all common doubled edges in each product make a single path; its Haar contraction yields one half of the normalized trace around the same remaining simple cycle. Including \(\chi_1/2\), each projected vector has amplitude \(1/4\) there; their overlap is \(1/16\). In the size-ten case there are no doubles internally and the shared-edge witness graph contains a common one-edge path and three independent three-edge paths between the same endpoints. The two joint products give the same four-trace contraction as [the earlier cube-to-cube witness](2026-11-30-six-loop-second-order-cube-hopping.md#haar-channels-and-the-logarithmic-derivative), of value \(1/16\) after both Wilson factors. Explicitly one may integrate two of the three-path holonomies using the fundamental Haar identity, giving \(1/2\) each; the remaining squared character has integral one. The coordinate checks in the fixture also verify that the four survivors omit cube edges along \(y\), giving each of the four relative \(y\)-edge labels once after translating to the reference cube.

The sizes four, eight and ten give the true bare energies 6, 12 and 15. Hence the two orders cancel for 4/8, since \(1/(9-6)+1/(9-12)=0\); for 4/10 the surviving coefficient is
\[
 (1/16)(1/3-1/6)=1/96.
\]
In particular there is **no rectangle-to-rectangle off-diagonal quadratic coefficient**, including after periodization. Symmetry makes their diagonal coefficient \(D_L\) one scalar. This is an actual Haar/resolvent coefficient, not a Laplacian chosen from the sign pattern.

## 2. Projection and difference budget

In the zero crystal-momentum fiber, let \(u_j\) be the sum of the four cube-chair slots omitting an edge along coordinate axis \(j\). The \(u_j\)'s are orthogonal with squared norm 4. Their differences have zero incidence because each axis meets each of the four antipodal classes once. They span the cube's single even \(E\) irrep inside \(\ker C\); projecting \(u_j\) there gives \(v_j=u_j-\tfrac13\sum_i u_i\). The six rectangle slots are indexed by (long axis \(i\), short axis \(j\)), \(i\ne j\). The cube coupling is exactly the map \(e_{ij}\longmapsto v_j/96\), as just computed. On the cube \(E\), its product with its adjoint is \(2\sum_j |v_j\rangle\langle v_j|/96^2=8I_E/96^2\). Thus precisely one orthonormal rectangle copy couples to the cube, with coefficient \(\sqrt8/96\); the other rectangle \(E\) is dark at quadratic level in the Hamiltonian. The cube quadratic compression is scalar \(C_L\) on its irreducible single copy. This gives the displayed matrix.

The extensive common scalar can be subtracted explicitly. In a loop's diagonal term the two marks must be the same face by center parity. Any face disjoint in links from that loop contributes its \(1/4\) square norm at energy \(15\), hence \(-1/24\), independently of vertices shared. Only a bounded number of incident faces remains, each bounded by the fixed reduced resolvent gap. For off-diagonals, witnessing targets are at uniformly bounded spatial distance, with finitely many loop types/face pairs and fixed resolvent bound (the Casimir spectrum has half-integer spacing). Schur summation therefore gives \(\|C_2+(\#\mathrm{faces})I/24\|\le C\) on the full bare band, and in particular \(|C_L-D_L|\le 2C\).

Writing \(d=C_L-D_L\), the three relative quadratic eigenvalues are \(0,(d-\sqrt{d^2+4b^2})/2,(d+\sqrt{d^2+4b^2})/2\). The two nonzero roots have product \(-b^2\). Their magnitudes cannot approach zero with the uniform bound on \(d\).

## 3. Transport to the actual spectrum

The compact \(K=9\) spectral cluster has a fixed conservative isolation radius (half-integer bare spectrum) and \(\|W\|\le3V\). On a complex disk \(|g|\le c/V\), its Riesz projector and compressed resolvent moment are uniformly bounded on that contour; the canonical polar map uses convergent binomial series there. Cauchy's bound on a smaller disk pays an \(O(g^3V^3)\) full-band energy norm remainder. Subtract \(9I\) and the common quadratic scalar, and divide by \(g\). The resulting operator is \(A+g C_{2,\rm rel}+O(g^2V^3)\), with \(A=-PWP\) and zero slope separated from the other slopes by \(1/2\). For \(g\le c V^{-3}\), the second polar rotation therefore differs from the inclusion by \(O(g)\). Since \(AP_0=P_0A=0\), it changes the reduced coefficient there only by \(O(g^2)\) in the divided operator. Restoring \(g\) proves an \(O(g^3V^3)\) error on the quadratic block. Each of the three branches in the exact true \(E_+\) Hamiltonian is repeated twice by exact cubic equivariance; there is no positive intra-copy line. The distinct-copy spacings exceed \(c_1 g^2\) if \(c_2\) is sufficiently small. The other irreps in this group are multiplicity free and forbidden from mixing by the full signed rest symmetry. This proves the stated exact absence without estimating near-zero stationary weights or modifying the Gibbs period.

**Limit.** This improves the fixed-regulator zero-momentum, zero-slope rest test rather than proving an infrared threshold. Coherent neutral thermal pairs at other momenta or in other bands, the signed source at fixed coupling, and the homogeneous weak-continuum inverse-5/2 moment remain open. Maxwell-like/massless and hidden-state controls are not ruled out by this sector restriction. Earlier extremal six-loop dispersion and [Münster's effective transfer analysis](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf) give context; this note does not assert scientific priority. The next test is whether nonzero *input* crystal-momentum fibers preserve any compatible source and spacing bound, not declaring the complete neutral sector gapped from \(\Gamma\) alone.
