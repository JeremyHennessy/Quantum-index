# A common magnetic face coupling splits a linked neutral pair

December 5, 2026 UTC. Track A / D1. Base 44ab6fd20bedf5be9846f6a7478b1d53c5b181da. The [earlier two-loop Bohr control](2026-12-05-wilson-two-loop-soft-excited-bohr-control.md) split different uncoupled loop gaps using unequal magnetic strengths. This note removes that mechanism: two spatial faces share an actual Wilson edge, use the **same** positive magnetic coupling, and their magnetic shifts split the symmetric and antisymmetric genuine physical singlets. It remains a finite anisotropic control.

## Two exact states and three intermediate channels

Take the open spatial graph of two elementary square faces with one shared edge, seven links total, and all its corresponding periodic temporal Wilson plaquettes. Let \(X=\chi_1(U_P)\), \(Y=\chi_1(U_Q)\), the two fundamental gauge-invariant loop functions and also their associated multiplication operators. Denote \(\kappa_j=I_{j+1}(\beta)/I_1(\beta)\). In the true physical singlet space the unperturbed kinetic operator \(K\) has ground \(1\) and an isolated nontrivial band at \(l=\kappa_1^4\) with orthonormal basis \(X,Y\). Indeed a nontrivial Gauss-singlet support cannot have a vertex with only one nontrivial incident carrier. On this graph the only such nontrivial supports with total highest weight at most four are the two four-cycles with every weight one and their unique bivalent couplings. The other eigenvalues have total highest weight at least five and are bounded by \((1+3/(2\beta))^{-5}\), separated from \(l=1-6/\beta+O(\beta^{-2})\) by order \(\beta^{-1}\). The two face holonomies are Haar-independent in the unweighted law, by conditioning on the common edge and using their disjoint complementary arcs.

Use the actual symmetric magnetic sandwich \(T=e^{\epsilon (X+Y)/4}K e^{\epsilon (X+Y)/4}\) with \(\epsilon=c\beta^{-2}\), \(c>0\), on both retained spatial faces. The first-order perturbation inside the band vanishes by individual edge center parity. The exchange reflection of the faces commutes with \(T\), so each parity has one simple eigenvalue near \(l\), separated from its other same-parity eigenvalues. Analytic perturbation on disks of radius \(c'/\beta\) with the isolating contours gives an \(O(\epsilon^3\beta^2)\) logarithmic remainder as in the linked-loop calculation; no degeneracy with the other reflection sector affects this remainder.

Set \(V=X+Y\). The second-order logarithmic splitting is computed from the equal diagonal entries and the off-diagonal entry
\[
 B_{XY}=\sum_{\mu}
 \frac{l+\mu}{8(l-\mu)}\langle V X,\Pi_\mu VY\rangle .
\]
Here the spectral projectors exclude the band. The coefficient combines the direct quadratic term \(\{V^2,K\}/32+VKV/16\) with the first-order excursion \(\{V,K\}/4\) on each side of the kinetic resolvent. The only overlapping terms are:

- Vacuum, with overlap one: \(X^2=1+\chi_2(U_P)\) and \(Y^2=1+\chi_2(U_Q)\) have no common nonvacuum representation support.
- The two color channels in \(XY\), orthogonal to the first terms by edge center parity. On the shared link their labels are \(0,2\) by \(V_1\otimes V_1=V_0\oplus V_2\). Averaging the shared link by the ordinary [Haar character contraction](https://arxiv.org/abs/hep-th/0008095) gives the outer six-edge loop character divided by two (use the opposite orientation on one face, without changing the characters). Its norm squared is \(1/4\); the remainder is \(3/4\) since \(\|XY\|_2^2=1\). Their kinetic eigenvalues are \(\kappa_1^6\) and \(\kappa_1^6\kappa_2\), respectively.

By the [fixed-order Bessel expansion](https://dlmf.nist.gov/10.40), the denominators \(l-\mu\) are \((-6,3,7)/\beta+O(\beta^{-2})\). Consequently
\[
 B_{XY}=\frac{\beta}{4}\left(-\frac16+\frac{1}{4\cdot3}+\frac{3}{4\cdot7}\right)+O(1)
        =\frac{\beta}{168}+O(1).
\]
The eigenvalues \(\lambda_+\), \(\lambda_-\) in the two reflection sectors satisfy
\[
 \log(\lambda_+/\lambda_-)=c^2\beta^{-3}/84+O(\beta^{-4}).
\]
Both are genuinely excited: the vacuum remains near \(1\) and both common energy distances above it are \(6/(a\beta)+O(a^{-1}\beta^{-2})\) at fixed lattice spacing \(a\). The changed intermediate channel denominators are meaningful: when the loops have separate kinetic links, the intermediate product eigenvalue would instead be \(l^2\), and the vacuum and product coefficients cancel at the leading order (indeed exactly in this expression). No independent-loop factorization is used here.

## Signed scalar and the actual period

The true midpoint multiplication mark \(D=X^2-Y^2\) is time-reflection even and spatial face-exchange odd. In the limit the two eigenvectors are \((X\pm Y)/\sqrt2\). Its matrix element tends to \(E X^4-E X^2Y^2=2-1=1\). The same holds after any fixed equal positive blank padding. The subtraction is important: a face-exchange-even source has zero matrix element between these two states exactly. In particular the result cannot be assigned to the symmetric sum of these faces or to the full physical scalar stress.

The [previous full-partition and filter estimates](2026-12-05-wilson-two-loop-soft-excited-bohr-control.md) apply here on the graph of seven unrestricted kinetic links before restricting the trace to singlets: multiplication is bounded by \(e^{O(\beta^{-2})}\), the vacuum normalization is \(1+O(\beta^{-2})\), and the product of \(\sum_j(j+1)^2\kappa_j^N\) is uniformly bounded when \(N\asymp\beta\). For any original compatible period the pair weight is at most \(C e^{-c'N/\beta}\) by its common energy and \(Z_N\ge1\); at \(N\asymp\beta\) it is comparable to one. With the [actual four-frequency filter](2026-12-04-native-four-frequency-inverse-seven-certificate.md) and fixed physical mesh and block size, the selected pair response has order \(\beta^3\) at \(N\asymp\beta\), and is at most \(C\beta^{-6}N^9e^{-c'N/\beta}\) for every compatible period. For \(N\gtrsim\beta^3\), needed to resolve the Bohr interval, it is exponentially small in \(\beta^2\) times a polynomial.

## Scope

This proves that the resolution-versus-occupation obstruction can be produced by shared-edge magnetic mixing, with equal face couplings, rather than a chosen kinetic detuning on independent systems. It does not show a corresponding mechanism for the spatial-even complete stress source or isotropic fixed-physical-separation refinement. The pair and comparator do not bound absolute low-energy source weight; neither conditional screening nor independent knowledge of common energy and Bohr frequency may be substituted for joint source control. Keep the Maxwell, log-soft and hidden-state controls. The next primary test should check the spatial-even source selection rule in a genuinely interacting construction without adding another minor variant of this anisotropic pair.

Separate internal referee verified the kinetic band, Schur weights, limiting coefficient, and signed-mark selection rule. [Fixture](verify-wilson-shared-edge-magnetic-bohr-splitting.mjs): 242 exact Haar tensor checks, 600 exact perturbation identities, and six numerical Bessel coefficient evaluations. The normalized numerical coefficient at \(\beta=2048\) is about 0.00595093, versus \(1/168\approx0.00595238\). The checked coefficients are not simulations of full isotropic dynamics or external peer review.
