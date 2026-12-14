# A fixed-magnetic Wilson bridge carries a nonvanishing soft rest-stress line

December 14, 2026 UTC · Track A D1/C · exact base a835529f27abb2c1c125000771139718efad9ab9. Actual three-square compact SU(2) Hamiltonian after ordered time refinement. No continuum mass-gap claim.

**Falsification.** A single connected compact Wilson graph with **all three identical magnetic weights \(u>0\) fixed** and a uniform vacuum gap nevertheless has an original-period physical rest-stress line whose positive frequency is \(c(u)\Lambda^{-3}+O(\Lambda^{-4})\), with weight bounded below independently of \(\Lambda\). Two genuine Gauss singlets of different angular structure are tuned to resonance through a bounded old electric coefficient; the bridge electric price \(\Lambda\) tends to infinity. The signed source is the complete \(K-V\), not an isolated plaquette, a modified clock, or a hand-picked auxiliary transition. Thus equal nonvanishing magnetic couplings, Gauss invariance and a uniform vacuum gap are **not** enough for a uniform soft bound when anisotropic electric scales are uncontrolled. This improves the adverse control, not the physical trace moment.

## 1. Real old singlets with equal energies and unequal signed slopes

Use the same physical graph and exact heavy-bridge elimination as [the joint neutral bridge calculation](2026-12-13-wilson-heavy-bridge-neutral-rest.md). The northwest and southeast square loops \(U_1,U_2\) meet at a vertex. The northeast connector uses their north/east root edges and two additional links. After Haar quotient at their bivalent vertex the two new electric coefficients sum to \(\Lambda\) in the connector holonomy variable, while all remaining site Gauss constraints stay. Split each old square's total electric coefficient equally over its four edges, \(\lambda_1/4,\lambda_2/4\); set \(\lambda_2=1\) and vary \(\lambda_1\) close to \(5/3\). Every plaquette has the literal potential \(u(1-\tfrac12\operatorname{Tr}U_p)\); choose any sufficiently small **fixed** \(u>0\). The Hamiltonian convention is [Kogut–Susskind's compact rotor](https://journals.aps.org/prd/abstract/10.1103/PhysRevD.11.395) with kinetic spectrum \(c_n=n(n+2)\) in unit quaternion metric. Without the bridge, each petal acts on a rooted holonomy by \(\lambda c_n+u-u x\), \(x=\tfrac12\operatorname{Tr}U\). The physical product imposes diagonal conjugation invariance, not separate angular neutrality. Each pair of equal integer angular types has one contraction singlet.

Write \(e_{\ell,n}(\lambda,u)\) for the old one-petal eigenvalue in angular type \(\ell\) continuing Casimir \(c_n\), \(n\ge\ell\). It is simple in the radial multiplicity space. In the scalar angular type the normalized basis is the character \(\chi_n(x)\), with \(x\chi_n=(\chi_{n+1}+\chi_{n-1})/2\) (omit \(n=-1\)). For angular type one use \(Y_n^i=\sqrt{3/c_n}\,X^i\chi_n\), \(n\ge1\), where \(X^i\) is the actual oriented left derivative on the root edge. Its \(i\) components have unit norm by SU(2) symmetry and the Casimir identity. The identity \(\chi'_{n+1}-\chi'_{n-1}=2(n+1)\chi_n\), obtained from the elementary Chebyshev character formula, gives
\[
 \langle Y_{n+1}^i,xY_n^i\rangle
 = b_n=\tfrac12\sqrt{\frac{n(n+3)}{(n+1)(n+2)}}.
\]
In particular \(b_1=1/\sqrt6\). Fixed-type perturbation by bounded \(x\) at an isolated unperturbed radial eigenvalue yields
\[
 e_{\ell,n}=\lambda c_n+u+(u^2/\lambda)a_{\ell,n}+O(u^4).
\]
The constant-free branch is even in \(u\) by \(U\mapsto -U\); the remainder and derivatives here are uniform on a fixed positive compact \(\lambda\)-interval. Direct adjacent-level summation gives \(a_{0,0}=-1/12,\ a_{0,1}=1/30,\ a_{0,2}=1/70,\ a_{1,1}=-1/30\). For example \(a_{0,2}=1/(4\cdot5)-1/(4\cdot7)\) while \(a_{1,1}=-(1/6)/5\).

Let \(\psi\) be the radial \((n_1,n_2)=(0,2)\) product and \(\phi\) the actual contracted angular-one \((1,1)\) product (the scalar contraction of three unit vector components, normalized by \(1/\sqrt3\)). The energy difference of these old branches is
\[
 d=5-3\lambda_1+u^2\left(-\frac{1}{20\lambda_1}+\frac1{21}\right)+O(u^4).
\]
At zero magnetic field, \(5c_{n_1}+3c_{n_2}=24\) has only \((0,2),(1,1)\); the second pair also gives a distinct scalar angular-zero product. For fixed small \(u>0\) that third branch is separated from \(\phi\) by \((u^2/15)(1/\lambda_1+1)+O(u^4)>0\), so there is an isolated **two**, not three, level cluster after tuning. All other old levels are separated by the discrete unperturbed spacing; bounded perturbation preserves a nonzero separation for small \(u\).

Since \(\partial_{\lambda_1}d=-3+O(u^2)\), the old crossing is unique in a fixed sufficiently small neighborhood at
\[
 \lambda_*=\frac53+\frac{37}{6300}u^2+O(u^4).
\]
For the complete signed dilation (\(\lambda_i\mapsto e^\tau\lambda_i,\ u\mapsto e^{-\tau}u\) on all magnetic coefficients), the difference of signed old diagonal matrix elements at that crossing is
\[
 d'_{\rm signed}
   =-4\left(\frac{37}{2100}\right)u^2+O(u^4)\ne0.                 \tag{1}
\]
Indeed the first electric difference scales like \(e^\tau\), and the second-order magnetic correction like \(e^{-3\tau}\); the zero-energy-difference tuning must be applied before differentiating. The bridge scalar \(+u\) in the old effective operator shifts both and cancels in the comparison. This slope is not the derivative along the tuned curve of equal energies.

## 2. The actual bridge mixes the two old singlets

The two required angular transition overlaps at the old crossing are
\[
 d_1=\frac{u}{6\lambda_*}+O(u^2),\qquad
 d_2=\frac{u}{30}+O(u^2).
\]
For \(d_1=\langle Y_{1,{\rm actual}}^i,X^i\chi_{0,{\rm actual}}\rangle\), the scalar ground acquires \(\chi_1\) with coefficient \(u/(6\lambda_1)\), and \(X^i\chi_1=Y_1^i\). For the \(n=2\) scalar in the other petal, mixing to \(\chi_1\) contributes \(-u/10\) to \(d_2\). The angular-one \(n=1\) state mixes to \(Y_2^i\) with coefficient \(u b_1/5\), and \(X^i\chi_2=\sqrt{8/3}\,Y_2^i\) adds \(2u/15\). Their difference \(u/30\) is essential: treating both terms as same-sign gives the wrong coefficient. Thus the relative root derivative \(\mathcal R_{12}=2\Delta_1\Delta_2\sum_i X_1^i X_2^i\) on the normalized physical pair has nonzero matrix element \(2\sqrt3\Delta_1\Delta_2 d_1d_2\), where \(\Delta_j=\lambda_j/4\).

Let \(P\) average the bridge and \(Q=1-P\). With \(\mathsf A=H_{\rm old}+u\) and connector \(w=\tfrac12\operatorname{Tr}\) of the actual closure, use \(F_E=\mathsf A-E-u^2PwQ[Q(H-E)Q]^{-1}QwP\). The heavy bridge formula is applicable uniformly here because \(u\) is fixed, \(\lambda_1\) stays in a compact positive interval and the old eigenstates have a fixed bounded Sobolev budget. To make the order explicit, \(wP\) is bridge fundamental with Casimir three. The product rule on the rooted left derivatives decomposes old kinetic application to \(wP\) into \(wP(\mathsf A-E+\kappa)\) and orthogonal linear tangent terms; \(\kappa=3(\Delta_1+\Delta_2)\). Quaternion Haar gives \(\int w^2=1/4\), \(\int wX^i w=0\), and \(\int (X^iw)(X^jw)=\delta_{ij}/4\). Thus its first two sandwiches are \(I/(12\Lambda)\) and \(-(\mathsf A-E+\kappa)/(36\Lambda^2)\). The third has the operators \((\mathsf A-E+\kappa)^2/108+\mathcal R/27+u^2 I/1152\) with \(\mathcal R=-\sum_i(\Delta_1 X_1^i-\Delta_2 X_2^i)^2\). The even intermediate bridge color Casimir eight gives the last scalar, while the fundamental derivative norm gives \(\mathcal R\). As in the linked proof, a finite right-iterated resolvent identity on fixed smooth old inputs bounds the next remainder by \(C\Lambda^{-4}\); no series in the whole unbounded kinetic operator is invoked. The remainder after only the two first terms is \(O(\Lambda^{-3})\) even as a vector from the isolated smooth old cluster to the entire old space. The first two terms and the third clock/scalar terms are diagonal in the two old branches. The individual squared root terms preserve each angular type. Therefore the off-diagonal coefficient from the third term of \(F_E\) is \(-J_*\), with
\[
 J_*=\frac{2\sqrt3\,u^2\Delta_1\Delta_2 d_1d_2}{27}
       =\frac{\sqrt3}{38880}u^4+O(u^5)>0 .
\tag{2}
\]
All constants are at a fixed small \(u\), not uniform as \(u\to0\).

## 3. Tune the full physical crossing, not two guessed eigenvalues

Let \(P_2\) be the two smoothly selected old branches for \(\lambda_1\) near \(\lambda_*\), and perform a second exact [Schur complement](https://arxiv.org/abs/2105.02058) within \(P\). In a fixed sufficiently small real energy interval around the isolated cluster, the remaining old block is invertible uniformly for large \(\Lambda\) by its spectral separation and \(\|F_E-(\mathsf A-E)\|\le C/\Lambda\). Its cross couplings to either smooth old state are \(O(\Lambda^{-3})\) already as vectors, since the two leading terms are scalar or diagonal clock terms. Hence this second elimination costs \(O(\Lambda^{-6})\) in the reduced matrix, not a competing third-order effect. Write the resulting real two-by-two matrix as \(G(E,\lambda_1,\Lambda)\).

There exist \((E_\Lambda,\lambda_\Lambda)\) at which both **exact diagonal entries** of \(G\) are zero. At \(1/\Lambda=0\) their Jacobian in \(E,\lambda_1\) is invertible by the old slope \(\partial_{\lambda_1}d=-3+O(u^2)\). The large-\(\Lambda\) reduced matrix and its first \(E,\lambda_1\) derivatives converge uniformly near that point. In detail, the high-bridge resolvent is \(O(\Lambda^{-1})\), \(\partial_E R_E=R_E^2\), and the old kinetic form is bounded relative to \(Q(H-E)Q\) uniformly there, so \(\|R_E (\partial_{\lambda_1}K_{\rm old})R_E\|=O(\Lambda^{-1})\). The old-complement inverse has fixed gap and uniform old graph norm, and the old radial branches are analytic; these give the analogous derivative bounds in the second complement. The inverse function argument is therefore a small \(C^1\) perturbation in the two variables, with no analyticity in \(1/\Lambda\) assumed. Moreover, through order \(\Lambda^{-2}\) the two diagonal corrections coincide at \(\lambda_1=\lambda_*\), so their difference gives \(\lambda_\Lambda-\lambda_*=O(\Lambda^{-3})\). The common energy shift begins with \(-u^2/(12\Lambda)\).

At this tuned point the off-diagonal entry is \(-J_*\Lambda^{-3}+O(\Lambda^{-4})\). The derivative in \(E\) of the exact double Schur map is the negative metric of the full embedding (differentiate the identity for the Schur form; the deleted components solve their block equations). It is \(-I+O(\Lambda^{-2})\) because the high-bridge embedding costs \(O(\Lambda^{-1})\), the other old branch complement \(O(\Lambda^{-3})\). Thus the two physical roots on either side of \(E_\Lambda\) have strictly positive gap
\[
 \omega_\Lambda=2J_*\Lambda^{-3}+O(\Lambda^{-4}).
\]
Their normalized physical eigenvectors converge, up to signs, to the matched half-sums and half-differences \((\psi\pm\phi)/\sqrt2\) embedded at bridge color zero. Other actual eigenstates have not been removed from the ensemble.

## 4. Full signed rest weight, fixed original Gibbs period

Off-diagonal entries of \(S=K-V=H-2V\) between unequal physical energies are exactly those of \(-2V\). This bounded multiplication formulation avoids any unjustified convergence of unbounded kinetic matrix elements. At the limiting pair the off-diagonal matrix element in the **mixed eigenvectors** has magnitude \(|d'_{\rm signed}|/2\): old \(V\) is diagonal between the two different angular types, and \(PwP=0\) makes the bridge scalar common. Equations (1)–(2) separate the shrinking frequency from its nonshrinking stress coefficient; the leading magnitude is \(37u^2/1050+O(u^4)\). Centering or subtracting a constant time plateau does not affect this nonstatic line.

At any fixed original \(B>0\) the full Gauss-projected partition is uniformly bounded above by the fixed finite-product rotor trace using the positive lower bound on all link electric weights, \(V\ge0\) and minmax. Both line energies stay finite. Hence the normalized weight \(Z_B^{-1}e^{-B(E_++E_-)/2}|S_{+-}|^2\) is bounded below by a positive \(u,B\)-dependent constant; the forward convention has the same conclusion. The vacuum gap stays uniformly positive: the electric operator has one invariant constant vacuum and a fixed positive next energy, while \(0\le V\le6u\). Minmax gives the stated gap for small fixed \(u\). In particular every positive inverse-\(\omega\) power diverges uniformly along this family despite the fixed original period, unchanged microscopic graph, fixed equal positive magnets and uniform vacuum gap. No qualitative relation to a physical continuum invariant-mass measure beyond this adverse test is asserted.

**Decision and scope.** The [previous protected-crossing control](2026-12-13-wilson-protected-crossing-soft-rest.md) required a magnetic weight approaching zero. That loophole is closed here without simply altering the source. **An unbounded electric hierarchy and a tuned old parameter remain**, so this does not disprove a uniform bounded-anisotropy estimate, the native logarithmic-coupling homogeneous theory, annular inverse-\(5/2\) for its actual normalized scalar, or a vacuum mass gap. No native interaction upper has been proved. Any useful physical mechanism must exclude this resonance in its own parameters or bound its actual source weight and occurrence. A particularly decisive continuation would price the avoided-crossing slope uniformly under comparable electric coefficients, not further optimize a small bridge constant. Maxwell, log-soft and coherent controls are unchanged.

[Independent reduced-rotor checker](verify-wilson-heavy-bridge-resonant-rest-2026-12-14.mjs) corroborates the four second-order coefficients, isolation of the third channel, signed slope and both unequal angular overlaps at five fixed magnetic weights with two radial cutoffs, plus 20 mixed-doublet checks. The proof uses the untruncated compact Schur map; these finite checks are not its replacement, an external review or a priority claim.
