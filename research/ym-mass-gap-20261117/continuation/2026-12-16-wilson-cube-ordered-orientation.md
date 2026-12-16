# A certified missing three-holonomy coordinate in the actual open Wilson cube

2026-12-16 UTC · Track A, nonlinear/source-dictionary test · base 97a8b5c2563ee24852b20efe175e36daa2d6b6ec. The two-cut common-anchor test requires approximating the complete signed source. This is an exact negative control for replacing *ordered composite holonomies* by the full pairwise Gram data of their **constituent** loops. It is not a lower bound for the physical two-cut residual, and does not rule out a dictionary which retains the actual ordered face trace.

**Result.** In an unrestricted compact SU(2) Wilson cube with all six faces at the same coupling, let M be beta times the four temporal deficits minus the two spatial deficits. In the explicit maximal-tree chart below, let G be all scalar parts and all mutual dot products of the five independent loop imaginary parts. The minimum squared loss of any G-measurable approximation to M is exactly
```
 E Var(M | G) = beta² E [ tau² sech²(beta tau) ],
 lim_(beta→infty) beta E Var(M | G) = 3,
```
where tau is the signed determinant of three specified holonomy vectors. The constant is in the stated bare cell normalization, not a claim of uniform physical normalization.

## 1. Exact cube action; none of its five Wilson chords are frozen

Label bottom A0,B0,C0,D0 and top A1,B1,C1,D1 in cyclic order. Choose a tree made of the four vertical edges, bottom A0B0 and top B1C1,D1A1; its two top horizontal pairs attach to opposite sides of bottom A0B0, so it is connected with seven edges and no cycle. Set its links to identity by vertex Haar changes, leaving a common base conjugation. The remaining bottom cyclic edges B0C0,C0D0,D0A0 carry X,Y,Z; the remaining top cyclic edges A1B1,C1D1 carry U,V. Each independent chord variable has Haar base measure. The six face words, up to reversal or cyclic order, are:
```
 bottom XYZ; top UV;
 sides U^-1, X, Y V^-1, Z.
```
This places the z direction in the role of Euclidean time for the signed local mark. Open boundary, no temporal wrapping or extra plaquettes. The Boltzmann factor is exp(-beta S) where S is the sum over all six of 1−Re(word). This exact tree step is classical; compare [D’Andrea et al., §V A](https://doi.org/10.1103/PhysRevD.109.074501). The fact that ordered triple traces are not determined by one- and two-word traces is also classical, cf. [Goldman, §4, (11), (15) and §4.1](https://arxiv.org/pdf/math/0402103#page=10). The original-law variance and its constant here are the calculation, not a priority claim about trace invariants.

## 2. The omitted orientation and its exact cost

Write each chord q=(a,x) as a unit quaternion, with scalar part a and vector x. Let tau=(x_X×x_Y)·x_Z. A scalar pair word depends only on scalars and dot products; Re(XYZ)=a_X a_Y a_Z−a_Z x_X·x_Y−a_X x_Y·x_Z−a_Y x_X·x_Z−tau. All other terms in S and M are G-measurable. Hence S=S_0(G)+tau and M=M_0(G)−beta tau in this convention. The square of tau is the determinant of the XYZ sub-Gram. Simultaneous quaternion inversion preserves product Haar and G and swaps the two tau signs. It is not assumed to be a symmetry of the nonabelian Wilson probability. In the Haar conditional law the signs are equiprobable whenever |tau|>0, and in the Wilson conditional law their relative weights are exactly exp(∓beta |tau|). The null case is continuous. Consequently the conditional variance is beta² tau²/cosh²(beta tau). This is the sharp L² debit, even for arbitrary nonlinear use of G. A signed triple or the actual ordered XYZ trace repairs the loss in this cube. This is internal color orientation, distinct from spacetime parity.

## 3. Sharp weak-coupling coefficient in the stated normalization

S is nonnegative and vanishes only if all five chord variables equal identity: side U^-1, X and Z force three identities, roof UV forces V, and the remaining side YV^-1 forces Y. For vector coordinates near identity the quadratic Hessian in each of the three real color coordinates is the sum of squares of the linearized face words, namely X+Y+Z, U+V, −U, X, Y−V and Z. Order the variables (X,Y,Z,U,V). The blocks of Q are
```
 Q_xyz = [[2,1,1],[1,2,1],[1,1,2]],
 Q_uv  = [[2,1],[1,2]],
 Q_xyz,uv has only entry (Y,V) = -1.
```
They give the XYZ Schur complement [[2,1,1],[1,4/3,1],[1,1,2]], determinant 2. It is positive definite; the six linear forms also show injectivity directly. The maximizer of the weight is unique on the gauge-fixed compact domain. On a small positive-scalar chart S≥c sum |x_i|² by its positive Hessian, while its complement has positive minimum cost. Smooth bounded local Haar densities and Laplace scaling therefore let the variables sqrt(beta) x converge with all fixed polynomial moments to a centered Gaussian with precision Q⊗I_3. This argument gives uniform integrability of the degree-six scaled tau²; the complement is exponentially small even after multiplying by beta³. In scaled coordinates beta tau→0 pointwise. Since sech²≤1, the same domination shows beta³ E[tau² sech²(beta tau)] converges to the Gaussian squared determinant. The three color rows of XYZ are independent with covariance equal to the inverse Schur complement. By whitening and the determinant expansion, E det² is 3! times the covariance determinant, here 6·(1/2)=3. No discarded exterior sector, Haar modulus or free-field law is asserted at finite beta.

## 4. Independent check and relevance

[Fixture](verify-wilson-cube-ordered-orientation-2026-12-16.mjs): 512 independent gauged-cube word reconstructions, inversion and conditional-variance checks, and a full 36-term Gaussian determinant contraction via inversion of the five-variable Hessian. This is an analytic weak-coupling limit on the actual finite open cube, not a fitted finite-beta trend. An Abelian or exactly flat linear Maxwell description omits the ordered triple from the action, so this particular orientation loss does not follow from a Gaussian pair comparator. The result addresses only the local discarded-coordinate risk: successive refinement may amplify or cancel it, and source normalization, overlap with the connected two-cut residual, rare exterior fields and the physical limits remain open. A retained dictionary built directly from the exact traced plaquettes already includes the bottom trace; its ability to approximate general bridge marks must be tested independently. Next use an ordered mixed trace with its original weight when collapsing a composed block, or establish a controlled scale transfer for its error. No inverse-5/2 moment, scalar threshold or common mass gap is established.
