# A shortest charged Wilson route still generates a true signed rest line

December 15, 2026 UTC · Track A C/D1 · reviewed base 3aba5497c282e98424c6b55fe11504579855f5fb. Actual homogeneous compact SU(2) Wilson Hamiltonian in the ordered fixed-mesh limit; research only.

**Result.** Two fundamental **shortest** charged routes between opposite corners of a unit cube, closed by the same exterior path, give the following nonzero matrix element of the **full** electric-shell commutator:
\[
 \langle \ell_B,[D_1,D_2]\ell_A\rangle=-\frac{137}{10752}.
\]
The exterior is not frozen in computing this commutator. An explicit external turn gives unequal native second-order diagonal coefficients and one additional uncanceled outside-connected transition. The numerical value is exact irrespective of how large the containing torus is. It forces genuine positive-frequency weight of the original complete signed rest source at \(\omega\asymp g\) on e.g. the spatial-volume-uniform path \(g=L^{-2}\), in a fixed high electric shell, with balanced weight bounded below by \(c\,g^4 e^{-36B-CBg}/(V Z_B^*)\) in the declared frequency band. This is a positive thermal line, not a continuum low-energy state or a vacuum gap. It rules out making the unlowerable shortest-route part stationary by mere bare electric-grade or boundary-charge restriction.

## 1. Full compact shell and the chosen shortest pair

In the convention of the [charged staple result](2026-12-15-wilson-charged-staple-lowering.md), \(H=K-gW\), \(K=-\frac12\sum_e\Delta_e\), \(W=\frac12\sum_p\chi_1(U_p)\). The signed total at rest is \((2K-H)/\sqrt V\) modulo a constant. In the fixed bare electric block \(P_\lambda\),
\[
 D_1=-P_\lambda W P_\lambda,\qquad
 D_2=P_\lambda W(1-P_\lambda)(\lambda-K)^{-1}(1-P_\lambda)WP_\lambda
\]
are the first two coefficients of the existing local diagonalization. The resolvent excludes the **full** equal-electric-energy block. This is the ordinary degenerate interaction algebra (compare [Bravyi–DiVincenzo–Loss](https://arxiv.org/abs/1105.0675)); the specific Wilson coefficients and global transition count are established below.

Take \(a=(0,0,0)\) and \(b=(1,1,1)\). Route \(A\) moves \(+x,+z,+y\); route \(B\) moves \(+z,+x,+y\). Both are of minimal length three and carry the same fundamental endpoint representations. Close both by the same simple exterior path, with successive straight legs from \(b\) via
\[
 (4,1,1),\ (4,4,1),\ (4,4,-3),\ (0,4,-3),\ (0,0,-3),\ a .
\]
Only \(a,b\) are shared with the cube paths. It has 21 links and the completed simple loops have 24 fundamental links, so \(\lambda=36\). Use all usual homogeneous faces on an even torus \(L\ge16\), so the touched region has an ordinary nonwrapping lift. The difference of the two loop boundaries is the \(xz\) face \(p\) at \(y=0,\ x,z\in[0,1]\). No cutoff on other loop or spin-network states in \(P_\lambda\) is made.

## 2. Diagonal term, including the exterior turn

Every plaquette has either zero, one, or two adjacent links in common with each completed loop. Let \(v_k\) be its contribution to the diagonal of \(D_2\) with \(k\) shared links. For \(k=0\), the product is edge-disjoint, has norm squared \(1/4\), and electric increase \(6\); hence \(v_0=-1/24\). For \(k=1,2\) the shared segment is consecutive; on a shared two-link segment the intermediate labels must agree at the bivalent corner. Multiplying fundamentals leaves either label 0 on the shared segment or label 2 there. Collapse the common segment to one Haar holonomy. The total squared norm is \(1/4\), by integrating both remaining paths conditionally on the common path. Haar contraction onto the trivial shared channel has coefficient \(1/4\) and thus squared norm \(1/16\), so the label-2 channel carries \(3/16\). For \(k=1,2\) the two electric increases are \(6-3k\) and \(6+k\). Therefore
\[
 v_1=-\frac1{16\cdot3}-\frac3{16\cdot7}=-\frac1{21},\qquad
 v_2=-\frac3{16\cdot8}=-\frac3{128}.
\]
The trivial channel at \(k=2\) is in \(P_\lambda\) and must not be inserted with an invented denominator.

The two loops have respectively nine and eight turns, the difference being the join at \(a\). On these paths a two-link overlap with a plaquette is precisely a turn; no face contains a disjoint pair or triple of occupied edges. Equivalently the counts \((n_0,n_1,n_2)\) are \((3V-87,78,9)\) and \((3V-88,80,8)\), as independently enumerated. The diagonal difference is \(v_2-2v_1+v_0=27/896\). The \(p\)-flip stays in the shell precisely in its trivial shared channel and has \(D_1\) coefficient \(-1/4\). The part of the commutator involving the two diagonals is thus \(-27/3584\).

## 3. The other intermediate states are counted, not discarded

For a three-insertion commutator term with one \(D_1\) face \(r\) and two \(D_2\) faces, parity must give the boundary of \(p\). There is no nonempty closed mod-two surface of at most four distinct faces: on a cubic torus of this size each other face meets at most one edge of a given face, so three cannot cover all four edges. Hence if \(r=p\), the remaining faces agree and the just-computed diagonal contribution is complete. The only \(D_1\) intermediate for \(r=p\) is the other simple loop: a single face with two shared adjacent links stays in grade only when both are reduced to zero. If \(r\ne p\), the \(D_2\) pair must be \(\{p,r\}\). Disjoint edge supports have zero second-order term by the linked grade commutator (the bare grade projections preserve support). Thus one must inspect only the 12 other faces sharing an edge of \(p\), while \(D_1\) also requires two shared adjacent links of one input loop. The complete list of additional surviving candidates is:

| Face \(r\) | Which loop admits the \(D_1\) flip? |
|---|---|
| \(xz\) at \(y=0,\ x\in[0,1],\ z\in[-1,0]\) | \(A\) (exterior turn) |
| \(xy\) at \(z=1,\ x,y\in[0,1]\) | \(B\) |
| \(yz\) at \(x=1,\ y,z\in[0,1]\) | \(A\) |

For each row the flipped loop is simple and has the original length. In the two possible orders of \(p,r\) in the second-order leg, the fundamental parity intermediates are simple loops of, respectively, the original length and the original length plus two (their order depends on the row). The shared-link sets that could create adjoint labels in the two products for the same intermediate are disjoint in each row; hence these are the only shared spin intermediates. The equal-grade intermediate is excluded exactly. The longer intermediate costs \(+3\), and each of its two magnetic overlaps is \(1/4\), by the same short-segment Haar contraction. Consequently \(D_2\) in each row is \(-1/48\). Each \(A\)-side \(D_1\) term contributes \(-1/192\) to \(D_1D_2-D_2D_1\); each \(B\)-side term contributes \(+1/192\). The complete result is
\[
 -\frac{27}{3584}+\frac{1-2}{192}=-\frac{137}{10752}.
\]
This is an element of the **uncompressed** shell commutator in the sense that the full \(P_\lambda\) block is used in its intermediate sum, not the commutator of two six-route matrices with the exterior removed. A shortest-route-only open cube could have more symmetry and would miss the exterior term above.

## 4. Transfer to the exact positive-frequency source

Let \(M=D_1|_{P_\lambda}\), and \(N=D_2|_{P_\lambda}\) minus its extensive kinetic-vacuum scalar. The [same local relative-form estimate used for the lower shells](2026-12-14-wilson-submagnetic-low-shells.md#2-a-finite-linked-normal-form-with-its-actual-error-paid) gives \(\|M\|+\|N\|\le C_\lambda\): a local zero-grade term with its vacuum scalar removed is bounded in form by a fixed constant times local kinetic energy. The same bound applies to the higher fixed normal-form coefficients after subtracting their respective scalar values. We need uniform separation of the slopes that have source weight, rather than relying on individual eigenvalues of \(M\) staying separated with box size. Fix a smooth compact cutoff \(\chi\) equal to one near zero. The multiplier \(\omega\chi(\omega/\delta)\) has Fourier \(L^1\) norm \(O(\delta)\). Applied to \(N\) under conjugation by \(M\), its operator norm is therefore at most \(C\delta C_\lambda\). Take \(\delta\) sufficiently small compared with the certified commutator matrix element. With an outer smooth cutoff equal to one on the entire bounded difference spectrum, the complementary multiplier \(a(\omega)=\omega(1-\chi(\omega/\delta))\) then gives \(\|a(\operatorname{ad}_M)N\|\ge c>0\), uniformly in volume. It vanishes in a fixed neighborhood of zero.

Use the exact order-five rotated Hamiltonian, whose extensive operator-norm remainder is \(\epsilon=O(g^6 V)\). On \(g=L^{-2}\) the \(K=\lambda\) diagonal block is separated from all other diagonal blocks by a fixed contour, since \(\lambda\) is fixed, the bare grid has spacing at least \(1/2\), and the source-independent relative form holds also at high \(K\). Its true polar projection differs by \(O(\epsilon)\). The same graph-domain block equation used in the [lower-shell comparison](2026-12-14-wilson-submagnetic-low-shells.md#3-compare-the-physical-low-bands-without-removing-other-links-from-the-gibbs-state) pays \(O(\epsilon^2)\) for the compressed bare \(K-\lambda\) and \(O(gV\epsilon)\) for replacing the projection in the bounded \(UKU^*-K\) difference. Both costs are \(O(g^3)\) on this path (respectively \(O(L^{-18})\) and \(O(L^{-8})\)). The surviving signed source coefficient in the block is exactly \(-2g^2 N\), after subtracting a scalar and the strictly diagonal \(-H\) contribution, by the native electric-diagonal identity \(F_1=0,F_2=-D_2\) for the compressed rotated kinetic operator. Thus the exact block energies, after a common shift and division by \(g\), are generated by \(M_g=M+O(g)\), and the actual source after the same permitted diagonal subtraction and dividing out \(-2g^2/\sqrt V\) has operator \(N_g=N+O(g)\).

Duhamel for conjugation by \(M\) versus \(M_g\) under the integrable time kernel of \(a\), which has a finite first moment, transfers \(\|a(\operatorname{ad}_{M_g})N_g\|\ge c/2\). Hilbert–Schmidt norm dominates operator norm; since the multiplier is odd and the source self-adjoint, a fixed positive amount of squared matrix element lies on the strictly positive part of the supported difference band. These are **true** energies, in \([c_1g,c_2g]\). Both endpoint energies after the common vacuum scalar shift are \(36+O(g)\). Their exact normalized balanced weight therefore gives the lower bound in the result. The commutator weight adds the exact factor \(2\sinh(B\omega/2)\) relative to the balanced weight, not a different thermal period or an electric-frequency surrogate. All other physical states remain in \(Z_B^*\).

This is a genuine nonzero timelike signal at rest from a shortest-route witness with no bare lowering step in its local charge sector. It does not classify thermally populated modes at fixed coupling as \(\eta\downarrow0\), pay the continuum stress inverse moment, or contradict vacuum mass generation. It falsifies extending the previous detour suppression to all charged sectors by a local shortening or symmetry rule. The next mechanism must account for the retained exterior dependence or control source-weighted charged propagation directly.

[Exact checker](verify-wilson-shortest-route-commutator-2026-12-15.mjs): full face inventories on three even tori, exact shared-label and intermediate-path tests, rational coefficient, 512 independent Haar moment tuples and the physical cluster replacement powers. These are checks of the algebra and claimed geometric support, not a numerical extrapolation to a continuum gap.
