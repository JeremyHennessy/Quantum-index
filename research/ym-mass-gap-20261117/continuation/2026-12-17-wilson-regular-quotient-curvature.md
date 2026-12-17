# Negative pointwise curvature on the regular, neutral Wilson gauge quotient

December 17 UTC · Track A C/D1 · actual finite periodic SU(2) Wilson Hamiltonian, continuous time, spatial regulator fixed, even cubic side L>=4. This closes the explicit **regular gauge-quotient loophole** of the [singular center-field obstruction](2026-12-17-wilson-ground-curvature-flux.md). Nonnegative pointwise ground-state diffusion curvature fails even when the test is gauge invariant, center neutral and translation invariant. Crucially, the geometric cost of a genuine invariant test is bounded uniformly in the volume. This is an actual interacting no-go for that curvature mechanism, not a spectral-gap or slow-stress theorem.

## 1. A central-plaquette field with a free effective gauge action

Use the same unit-quaternion link metric, V=L³, W=sum_p(1−Re U_p), H=−a Delta+kappa W, a=1/(2 kappa). In quaternion notation i²=j²=−1 and ij=−ji. On sites x=(x_1,x_2,x_3) with coordinates 0,...,L−1 choose
```
U_(x,1) = (−1)^x_2 [i if x_1=L−1, otherwise 1],
U_(x,2) =           [j if x_2=L−1, otherwise 1],
U_(x,3) = 1.
```
The (-1)^x_2 factor is periodic and contributes −1 to each 12 plaquette. The i,j commutator contributes another −1 only on the L intersections of the two wrap planes. Other faces are +1. Hence W=2(V−L)>=V. The two based fundamental winding holonomies at the origin are i and j. Any gauge stabilizer is fixed by its value at the origin, transported along links, and that value has to commute with both. Their common centralizer is the center, so the effective gauge group SU(2)^V/{diagonal +/-1} acts freely at this point. It is in the open regular stratum. No nontrivial bundle boundary or restriction on link integration was introduced; these are literal periodic links.

The exact positive normalized ground state psi is invariant under gauge transformations and under each flat center twist tau_d that multiplies links in the d-th wrap plane by −1. The twists commute with H because each elementary face encounters zero or two changed oriented links. Conjugation by i followed by tau_2 fixes the displayed field; conjugation by j followed by tau_1 does likewise. In left trivialization their differentials act on every link as Ad(i) and Ad(j) respectively; central signs disappear from the derivative. The common fixed vectors of these half-turns on the imaginary quaternions are zero. Thus grad(log psi)=0 at this **regular** background, not because the gauge orbit itself is singular.

Let S=Hess(log psi). The eigenfunction equation yields Tr S=(kappa W−E0)/a. Gauge invariance gives S(X,K_xi)=−d log psi(nabla_X K_xi)=0 for every gauge field K_xi at the critical point. Thus the entire trace lies in the 6V-dimensional horizontal subspace. The [actual compact vacuum energy bound](2026-12-17-wilson-weak-rest-fsum.md) gives E0<=C_0 V. For kappa>=max(1,2C_0) the horizontal maximal eigenvalue satisfies
```
lambda_max(S|horizontal) >= (kappa W−E0)/(6 a V) >= kappa²/6.
```

## 2. Actual Gauss-invariant two-jet and its volume-uniform debit

A unit horizontal eigenvector v for this eigenvalue lifts a quotient tangent vector. On the smooth local Riemannian quotient choose a compactly localized smooth test with that gradient and zero quotient Hessian at the chosen point; pull it back to a smooth globally defined gauge-invariant test f. The horizontal-horizontal Hessian vanishes because the horizontal ambient connection of basic fields projects to the quotient connection (the elementary horizontal connection identity, e.g. [O'Neill, *The fundamental equations of a submersion*, Lemma 1](https://projecteuclid.org/journals/michigan-mathematical-journal/volume-13/issue-4/The-fundamental-equations-of-a-submersion/10.1307/mmj/1028999604.full)). The nonzero vertical rows must still be paid. For any infinitesimal gauge generator K_xi,
```
Hess f(X,K_xi) = −<v,nabla_X K_xi>.
```
This follows by differentiating K_xi f=0, not by prescribing an inadmissible zero full Hessian.

In left trivialization the orbit derivative B from site Lie-algebra coordinates to link coordinates is `(B xi)_(x,d)=xi_x−Ad(U_(x,d)) xi_(x+d)`. Its positive metric B*B is the adjoint covariant site Laplacian. At the displayed background the Ad matrices are diagonal in the i,j,k color basis; each color is an ordinary real scalar lattice Laplacian with wrap angles (theta_1,theta_2,theta_3) equal to (0,pi,0), (pi,0,0), or (pi,pi,0). Center signs drop out. Its eigenvalues are exactly `4 sum_d sin²((2 pi n_d+theta_d)/(2 L))`. Each color has at least one half shift, so none is zero.

Choose real sine/cosine site eigenvectors xi_j of unit site L² norm, each of pointwise size <=sqrt(2/V). The corresponding fields K_(xi_j/sqrt(lambda_j)) give an orthonormal vertical basis at the background. Left/right Killing fields on a link have covariant derivative bounded by C times the endpoint parameters, and product geometry makes the derivative of a gauge vector field block-diagonal in the links. Thus
```
||nabla K_(xi_j/sqrt(lambda_j))||_(op) <= C / sqrt(V lambda_j)
||Hess f||_HS² <= 2 sum_j ||(nabla K_(xi_j/sqrt(lambda_j)))^* v||²
                <= (C/V) Tr (B*B)^(-1) <= C'.
```
For the last bound reduce each n+theta/(2pi) to a centered shifted cube; sin gives lambda>=c |n+theta/(2pi)|²/L² and the shortest shifted vector has length >=1/2. Unit-width radius shells contain <=C (r+1)² points. Summation gives O(L³) for the inverse trace including all three colors. This controls the cost for the quotient test even though the smallest orbit singular value tends to zero. No inverse on physical Hamiltonian states is introduced here.

## 3. Failure on the invariant neutral scalar algebra

Use the actual ground Markov generator D=a(Delta+2 grad log psi · grad); the positive Hamiltonian (H−E0) is unitarily equivalent to −D. The Bochner identity gives at this f and field
```
Gamma_2(f)/Gamma(f)
 = a( ||Hess f||_HS² + Ric(v,v) − 2 S(v,v) )
 <= a(C'+2−kappa²/3).
```
Here |v|=1 and Ric=2 for the unit spheres. The [Bakry–Émery convention](https://journals.sns.it/index.php/annaliscienze/article/download/389/379/608#page=2) is Gamma(f)=a|grad f|². For all sufficiently large kappa this ratio is at most −c kappa with a universal c>0. The result is strictly for the actual normalized invariant diffusion with the orbit geometry included, not evidence from bare product curvature.

The witness can also be made center neutral and translation invariant without paying any new pointwise term. The strict inequality and nonzero gradient persist on an open neighborhood of the regular orbit. There select a nearby orbit with all three fundamental winding traces nonzero and with a plaquette trace profile along each orientation having distinct entries across sites. The excluded equalities are zero sets of finitely many nonidentically-zero real-analytic functions on the connected link product: varying a link belonging to only one of two distinct plaquettes distinguishes their traces. Any nontrivial translation then changes the plaquette profile, even if followed by a center twist; any nontrivial twist alone changes a nonzero winding trace. All images of this nearby regular orbit under the finite translation/twist group are distinct. Localize f with a quotient bump identically one near that orbit, supported in a neighborhood disjoint from its images. Sum its translates over this finite group. Locally only the identity term remains, retaining the gradient, second jet and negative ratio (with, for example, half the constant). No quantitative lower bound on the measure of these neighborhoods is asserted. The symmetrized witness is a smooth scalar test, not the specified stress mark.

## 4. Why this changes the research direction

The prior singular obstruction explicitly could not test gauge-invariant gradients. The literal twist background, adjoint Laplacian inverse-trace budget and invariant jet close that loophole. Positive uniform pointwise curvature is not restored by working on the regular physical quotient, by removing global center charge, or by imposing zero spatial momentum. This is an everywhere-curvature obstruction only; it leaves room for a source-weighted integrated form bound or a different connected spectral mechanism. It does not identify typical configurations, suppress collective or rare contributions, or estimate either sign of the actual normalized slow stress response. Keep the previous Maxwell/log-soft, hidden-channel, coherent and signed-cancellation controls. Do not optimize pointwise curvature on other charts after this failure; pursue original-law weighted dynamical control.

[Independent fixture](verify-wilson-regular-quotient-curvature-2026-12-17.mjs) checks 56,404 exact quaternion/plaquette/symmetry assertions and 840 direct covariant Laplacian tests of the shifted Fourier modes, and reports numerical inverse-trace checks. The analytic shell estimate, invariant two-jet and ground-state equation supply the proof, not numerical eigenvalues. No physical inverse-fifth estimate, gap, continuum construction or originality claim.
