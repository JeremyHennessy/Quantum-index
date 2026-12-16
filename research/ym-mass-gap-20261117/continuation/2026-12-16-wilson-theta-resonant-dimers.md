# Actual Wilson resonant dimers and a nonzero rest-source line on two adjacent squares

December 16 UTC · Track A C/D1 · base f187c6e8aee193a6a82c58d76e3115c6c69da6aa. The graph is the exact open two-square compact SU(2) Hamiltonian, not a replacement magnetic rule or a full-torus dynamical claim.

**Result.** On two squares sharing an edge, the first-order magnetic compression on every bare electric eigenspace is a disjoint union of two-state resonances and singletons. There are infinitely many equal-electric resonant pairs with one-face matrix element tending to one in unnormalized fundamental-trace units. At bare energy 48, after diagonalizing the true interacting Hamiltonian, the exact rest mark \(S=K+gW\) has a positive line in each reflection character at
\[
 \omega(g)=2\sqrt{2/5}\,g+O(g^2),\qquad
 |S_{+-}(g)|=\tfrac{106489}{1178100}g^2+O(g^3).
\]
Thus the leading magnetic eigenvalue split and the leading **signed source amplitude** are different orders. The amplitude is not exactly zero. There is no shrinking-positive-threshold claim at fixed interaction.

## 1. Use the actual one-face operator on the Gauss-invariant space

Fuse the degree-two paths of the open graph into three paths of lengths \(3,1,3\) between the two trivalent vertices. A Gauss basis uses nonnegative highest weights \((a,b,c)\) (shared edge \(b\)), satisfying triangle inequalities and even sum. Each admissible triple has multiplicity one: the normalized trivalent intertwiner is used at both ends. The valence-two constraints force the same highest weight along each path; the product path holonomies have independent normalized Haar laws. In electric units
\[
 K=\tfrac12[3a(a+2)+b(b+2)+3c(c+2)].
\]
This is the full Gauss Hilbert space of the named open graph. Take \(W=W_{ab}+W_{bc}\) as the sum of the actual fundamental face traces. Use the compact Hamiltonian \(H=K-gW\) after omitting a constant; the source at rest \(S=K+gW=2K-H\) is the exact logarithmic opposite tilt of these two terms, also unaffected by scalar conventions for positive lines. Centering does not change the line. The link Casimir and plaquette action are the standard [Kogut–Susskind framework](https://doi.org/10.1103/PhysRevD.11.395); the recoupling rule below is consistent with the standard spin-network plaquette integrals (see [Sreeraj, Eq. 2.37](https://newweb.bose.res.in/linked-objects/academic-programmes/PhD%20Thesies/2016/Sreeraj%20TP.pdf#page=38)).

The left trace shifts \(a,b\) independently by \(\pm1\), leaving \(c\) fixed; the right trace interchanges \(a,c\). For the left \(+,-\) step put \(r=(a+b-c)/2\). Its absolute coefficient is
\[
 w(a,b,c)=\frac{(b-r)(a-r+1)}{\sqrt{(a+1)(b+1)(a+2)b}}.
\]
For an analytic check, combine the two new spinors in the normalized singlet at a vertex. The map into \(a+1\) uses a normalized Schwinger creation \(A^\dagger_s/\sqrt{a+1}\); into \(b-1\) it uses the antisymmetric annihilation map with denominator \(\sqrt{b+1}\). The singlet contraction gives \(\sum_s A^\dagger_s B_s/\sqrt{2(a+1)(b+1)}\) up to sign. The flavor ladder commutes with the determinant creator. On a coupled highest-weight polynomial consisting of the \(r\)-th determinant power times \(a-r\) free \(A\) and \(b-r\) free \(B\) upper spinors, its adjoint followed by itself is multiplication by \((b-r)(a-r+1)\): differentiate the free \(B\)'s, then the free \(A\)'s, with the determinant untouched. This determines the squared reduced coefficient. Taking the two conjugate endpoints and the normalized path dimensions multiplies it by \(2\sqrt{(a+1)(b+1)/((a+2)b)}\), yielding the formula. Other allowed signs may be computed by ordinary 6j recoupling. Explicitly, the modulus is the square of the 6j with top labels \((a,b,c)/2\), bottom labels \((b',a',1)/2\), times \(\sqrt{(a+1)(b+1)(a'+1)(b'+1)}\). This follows by contracting the four CG tensors at one endpoint and its conjugate at the other; the spectator dimension cancels. For the all-zero vacuum to one fundamental face this convention gives amplitude 1.

## 2. Classify first-order resonances without treating electric labels as physical energies

On a left step \((a,b)\mapsto(a+s,b+t)\), the change in \(K\) is \(3s(a+1)+t(b+1)+2\). The equal-sign steps cannot preserve energy when valid. A valid \(+,-\) step is on \(b=3a+4\); a valid \(-,+\) step is on \(b=3a\). These criteria are mutually exclusive. Right steps satisfy the corresponding rules with \(c\) replacing \(a\). A vertex eligible from both faces would have \(3(a-c)\in\{0,\pm4\}\), so \(a=c\). Then \(b=3a\) or \(3a+4\) contradicts \(b\le2a\), except the zero triple where a lowering step is not valid. Therefore no connected component of the exact first-order shell graph has more than two vertices.

For any \(a\ge0\) take \(b=3a+4,c=a+b\). Both triples are admissible and the coefficient is \(\sqrt{b(a+1)/((b+1)(a+2))}\to1\). Thus no positive-denominator selection rule eliminates all one-face mixing, even in high neutral representations. But \(P_E W P_E\) is the first-order Hamiltonian within that shell, so in its own eigenbasis it is diagonal. A bare equal-electric matrix entry cannot be promoted to a physical stress transition.

## 3. Compute the first genuine signed line

At \(E=48\) the entire shell is \(u=(0,4,4), v=(1,3,4)\) and their two reflected triples (reflection exchanges \(a,c\)). Exact enumeration is finite since the positive quadratic summands bound all three labels. Both dimers have \(w^2=2/5\). Reflect the first dimer basis literally to fix its phases; the two reflection characters each contain one eigenvector of each slope. No two-step face path connects distinct vertices in this shell: each step changes \(b\) by an odd number, ruling out direct partners, and two steps cannot change \(a\) by at least three between the reflected dimers.

In the isolated finite spectral subspace of the exact \(H\), use the canonical analytic isometry from the bare shell. This is permitted for the open graph because \(W\) is bounded (norm at most 4), \(K\) has compact resolvent, and the named shell has a strictly positive bare isolation contour. In the graph norm of \(K\) its off-shell first derivative is \(Q(K-E)^{-1}QWP\), since \(H=K-gW\). Hence the compressed \(K\) has expansion \(EI-g^2 A+O(g^3)\) with \(A=PWQ(E-K)^{-1}QWP\). No term from the isometry normalization is omitted: compute \(U^*(K-E)U\), and both zero-order factors lie in the kernel of \(K-E\). The \(O(g^3)\) constant is claimed for this fixed shell and graph. The exact second-order diagonal values are

| Incoming vertex | Outside energy : squared face coefficient | \(A\) |
|---|---|---:|
| \(u\) | \(30:1,\ 58:3/5,\ 70:1\) | \(-247/4950\) |
| \(v\) | \(31:15/16,\ 39:1/400,\ 52:1/2,\ 60:3/10,\ 69:24/25\) | \(-601/4284\) |

Each value is the sum of the entries divided by \(48-E_{\rm out}\); both reflected values agree by exact symmetry. The true simple states within either parity (for small positive \(g\)) tend to the two dimer combinations. The off-diagonal of \(A\) in that basis has absolute value \(|A_u-A_v|/2\). The true off-diagonal of \(H\) is zero, giving \(2K\) for the positive-frequency source and the claimed amplitude. At any fixed period \(B>0\), one ordered pair contributes exactly its Gibbs weight difference times the squared source amplitude, hence has leading commutator weight \(B e^{-48B}\,2w (A_u-A_v)^2 g^5/Z_{g=0}(B)\) in total-source units. This is a positive term of the full trace, not an upper bound on all other pairs. If normalizing by the square root of the two-face count, divide the weight by two.

## 4. Controls and follow-through

This supplies an actual mechanism and its limit: first-order resonance is real, whereas the physical signed-source transition starts with **different virtual self-energies**. Exact selection rules do not imply absence of genuine slow lines. Conversely this is an \(O(g)\) gap on a fixed graph, **not** positive spectral weight at arbitrarily small frequency at fixed \(g\), and it does not show failure of an \(O(\eta^{1+\epsilon})\) bound for the full Wilson theory. At \(g=0\) the line disappears; the same two-spinor calculation would not follow from Maxwell or an abstract gapless comparator. Continuing requires controlling virtual self-energy differences or cross-resonance terms when genuine larger Wilson shells mix and the exterior is retained. No thermodynamic, continuum/calibrated stress, inverse-5/2, or shared mass-gap conclusion is supported. Manuscript readiness B is unchanged.

[Exact fixture](verify-wilson-theta-resonant-dimers-2026-12-16.mjs) checks the closed moving-spin coefficient against integer Racah factorials, the graph classification at finite labels, complete \(E=48\) membership, absence of two-hop off-diagonal contributions and exact nonzero second-order source (8,809 assertions). The general geometry, graph-norm perturbation and physical interpretation are analytic. No external review or priority assertion.
