# A collapsing neutral Wilson band survives a fixed physical magnetic tilt

December 9 UTC · Track A C/D1 · actual compact Wilson negative control, fixed open square. The [preceding rotor comparator](2026-12-09-wilson-thermal-rotor-collapsing-band.md) required the perturbation of individual kinetic eigenvectors to vanish. In particular its accumulated physical spatial tilt vanished. That small-perturbation assumption can be removed entirely: **any fixed finite positive spatial tilt in physical units** is compatible with order-one thermal forward source weight in a shrinking nonzero frequency band. The proof uses second and fourth moments of genuine energy differences in the *interacting* thermal state, not the occupation of selected electric labels, and does not follow from the small-tilt eigenvector argument.

## 1. Exact Wilson page and assertion

On the physical Hilbert space of the open SU(2) square, the only loop reduces by tree gauge to a conjugacy class. Under multiplication by the Haar radial density's square root, its character basis becomes the Dirichlet sine basis indexed by n >= 1 on (0,pi). The bounded contractible scalar V = (1/2) Tr U_p acts by cos(theta). Hence V associates neighboring sine labels with entry 1/2; V'(0)=V'(pi)=0. This is center-neutral (there is no winding flux on the open square) and uses all physical states of the page.

Fix L>0 and a finite g>0. Write a=L/N (restrict to even N if desired), take 0<epsilon<=1, and set
```
b=2/(a epsilon^2),  u=ag,  K_a(n)=(I_n(b)/I_1(b))^4,
T_a=exp(ag V/2) K_a exp(ag V/2).
```
These are the actual Wilson temporal convolution on each of four links, gauge projection and full spatial magnetic factor from the square. In particular N u=Lg is fixed nonzero, and b u=2g/epsilon^2 diverges in the soft-band limit. Let A_a=T_a/||T_a|| and let E_i be its energies -log(lambda_i(A_a))/a. Use the complete original-period normalized forward measure of the literal site multiplier V,
```
W_a(J) = sum_(i,j: E_j-E_i in J) exp(-L E_i) |V_ji|^2 / Tr(A_a^N).
```
No diagonal or zero-energy mass contributes to a band away from 0. There are constants 0<k<K and w>0 depending on L,g, but not epsilon, such that for all sufficiently small epsilon,
```
liminf_(N -> infinity at fixed epsilon) W_a([k epsilon, K epsilon]) >= w.
```
This is a sequential anisotropic limit. No uniform claim for arbitrary simultaneous choices of a(epsilon) is made.

## 2. Recover the interacting clock, including its partition

Put H_0=-epsilon^2 d^2/dtheta^2 with Dirichlet boundary, H=H_0-gV. For each fixed n, the [integer modified Bessel integral](https://dlmf.nist.gov/10.32.E3) gives b(1-I_n(b)/I_1(b)) -> (n^2-1)/2: rescale theta=x/sqrt(b) in the numerator integral with cos(theta)-cos(n theta) and in the denominator with cos(theta). Uniform domination follows from 1-cos(theta)>=2 theta^2/pi^2 on the integration interval, and b|cos(theta)-cos(n theta)|<=(n^2+1)x^2/2. The Gaussian second moment divided by the Gaussian mass is 1. Thus D_a=(1-K_a)/a converges diagonally on each sine mode to H_0-epsilon^2. The D_a eigenvalues increase with n: the positive Bessel successive ratios are below 1 by the [proved ratio bounds](2026-12-09-wilson-thermal-rotor-collapsing-band.md#uniform-bessel-control-and-actual-gibbs-normalization). For c>0, this monotonicity gives norm convergence of (D_a+c)^(-1) to the compact (H_0-epsilon^2+c)^(-1), by first truncating at a fixed index and using the increasing tail bound.

Now Q_a=(T_a-K_a)/a is uniformly bounded and converges strongly to gV, since exp(agV/2)=1+agV/2+O(a^2) in norm and K_a->1 strongly. For sufficiently large c, factor
```
((1-T_a)/a+c)^(-1) = (D_a+c)^(-1) [1-Q_a(D_a+c)^(-1)]^(-1).
```
Both inverses are uniformly controlled; Q_a(D_a+c)^(-1) converges in norm to gV(H_0-epsilon^2+c)^(-1) by compactness, so the resolvent converges in norm. The limit is the resolvent of H-epsilon^2. This implies convergence of each finite set of isolated eigenvalues and eigenprojections (use a small contour for the bounded resolvent eigenvalues); the Dirichlet eigenvalues are simple by the ODE initial-value uniqueness and single left boundary condition. The essential point 1/a of (1-T_a)/a is outside the observed windows. For fixed indices, -log(lambda_i(T_a))/a and the corresponding (1-lambda_i(T_a))/a have the same limit. Shifting by the vacuum or by epsilon^2 leaves all band differences and normalized weights unchanged.

The partition must also converge. Nonzero eigenvalues of T_a are those of K_a^(1/2)exp(agV)K_a^(1/2), hence ordered eigenvalues lie between exp(-ag)K_a(n) and exp(ag)K_a(n). For n-1<=floor(b), the positive Bessel bound yields K_a(n)^N <= exp(-(L epsilon^2/2)(n-1)n). Above the last such n, the geometric tail costs at least exp(-N) per additional label and its first prefactor tends to zero as a->0 at fixed epsilon. The fixed factor exp(Lg) is harmless here. First truncate in n and then pass a->0 to obtain Tr(T_a^N)->Tr(exp(-L(H-epsilon^2))). This argument does not discard high common energies in the actual finite-period trace.

## 3. Detect interacting positive frequencies without following individual modes

At each epsilon use the **interacting** energy basis of H. With Z_L=Tr(exp(-LH)), let M_r=sum_(i,j) exp(-LE_i)|E_j-E_i|^r |V_ji|^2/Z_L for even r. The unweighted convention M_0<=1 includes zero differences. We prove
```
M_2 >= c_2 epsilon^2,    M_4 <= C_4 epsilon^4
```
with positive epsilon-independent constants at fixed L,g. The corresponding second and fourth unnormalized moments are exactly ||B exp(-LH/2)||_2^2 and ||D exp(-LH/2)||_2^2 for B=[H,V]=[H_0,V] and D=[H,B]. The differential identities hold on smooth Dirichlet eigenfunctions. In particular V phi belongs to Dom(H^2) for an eigenfunction phi: it obeys Dirichlet boundary, and H(V phi)=E V phi-epsilon^2(2V'phi'+V''phi) vanishes at the boundary because both phi and V' do. Thus the spectral moment identities are valid with no formal domain changes. The trace and norm estimates below justify the sums.

**Lower second moment at a short actual thermal time.** V only shifts n up or down one in the free basis. In the upper shift B has coefficient epsilon^2(2n+1)/2. For n in [1/(epsilon sqrt(t)),2/(epsilon sqrt(t))] this gives
```
||B exp(-tH_0/2)||_2^2 >= c epsilon t^(-3/2)
```
for sufficiently small epsilon at fixed t (the number of such labels is at least 1/(2 epsilon sqrt(t)), and their free weights are >= exp(-4)). Both shift coefficients also give ||B exp(-rH_0)|| <= C epsilon r^(-1/2). The bounded perturbation formula for e^(-tau H) vs e^(-tau H_0), tau=t/2, with B acting to its left, gives the difference in Hilbert-Schmidt norm at most
```
g integral_0^tau ||B exp(-(tau-s)H_0)|| ||exp(-s H)||_2 ds
<= C g exp(g tau) epsilon^(1/2) tau^(1/4).
```
Here min-max gives E_n(H)>=epsilon^2 n^2-g, which implies ||exp(-sH)||_2<=C exp(gs) epsilon^(-1/2)s^(-1/4); the convolution of (tau-s)^(-1/2) and s^(-1/4) is finite. For a bounded justification insert the free sine projection P_m between B and each semigroup on the left of the formula. It commutes with exp(-r H_0), so the same bound holds and dominated convergence applies to the integral in Hilbert–Schmidt norm. For each smooth H-eigenvector and each free sine basis vector, B P_m converges to B on its H_0^(1/2) domain by the shift estimate, which identifies the limiting matrix elements. In ratio to the free lower-norm bound the error is <= C g t exp(gt/2). For any fixed g choose a fixed 0<t<=L small enough that this is <=1/2. The lower bound on ||B exp(-tH/2)||_2^2 is then c(t) epsilon. This use of t is solely an inequality for a positive measure on the **same interacting energies**, not a replacement of the original Wilson period L in the observable.

**Transfer the paid bound to the original period.** The same shift coefficients give ||B phi_i||^2 <= C epsilon^2 <phi_i,H_0 phi_i> <= C epsilon^2(E_i+g). For a fixed cutoff R>0, thermal second-moment weight with starting energy E_i>R at time t is <= C(t,g) epsilon exp(-tR/4): bound (E+g)exp(-tE/4) on E>=-g, extract exp(-tR/4), and sum exp(-tE_i/2) <= C(t,g)/epsilon. Choose R once so at least half the t-lower bound remains. On this part exp(-L E_i) >= exp(-(L-t)R)exp(-t E_i). This proves an unnormalized lower bound c(L,g)epsilon at L. The partition is at most C(L,g)/epsilon, by the same min-max estimate, so M_2 >= c_2 epsilon^2. This argument does not restrict the energy of the final endpoint. Moreover no fixed number of starting eigenstates can pay the band: each has Gibbs probability <= exp(Lg)/Z_L=O(epsilon) and sum_j |V_ji|^2<=1. In particular the vacuum leg alone cannot carry its order-one forward mass.

**Upper fourth moment.** Use the exact identity
```
D=[H_0,[H_0,V]] - 2g epsilon^2 (V')^2.
```
The first term has two shifts of size epsilon^4(2n+/-1)^2/2, so its norm on a vector phi is <= C epsilon^2||H_0 phi||. The second term has operator norm <=2g epsilon^2. Consequently ||D phi_i|| <= C epsilon^2(|E_i|+2g). Min-max in both directions, epsilon^2 n^2-g<=E_n<=epsilon^2 n^2+g, shows the Gibbs average of (|E_i|+2g)^2 is bounded at L uniformly in epsilon: use the decaying Gaussian times a fourth-degree polynomial and Z_L>=c(L,g)/epsilon. Thus M_4<=C_4 epsilon^4.

**A true positive band, not the equal-energy atom.** Choose kappa^2<=c_2/4 and K_0^2>=4 C_4/c_2 with K_0>kappa>0. Frequencies |omega|<kappa epsilon can contribute at most kappa^2 epsilon^2 to M_2; those with |omega|>K_0 epsilon contribute at most C_4 epsilon^2/K_0^2 by M_4. The middle interval carries at least c_2 epsilon^2/2 and hence total mass >=c_2/(2K_0^2). At least half is forward: for each unordered pair the lower-energy starting state has the larger Gibbs weight and the two matrix moduli agree. Thus the positive interval [kappa epsilon,K_0 epsilon] carries weight >=c_2/(4K_0^2). At fixed epsilon choose finitely many contributing pairs totaling at least half; by Section 2 their positions and weights converge in the actual discrete Wilson pages. Enlarge the band to [kappa epsilon/2,2K_0 epsilon] so these finitely many transitions are interior. This proves the asserted lower bound for the original discrete Wilson trace and requires no convergence of moments across the moving cutoff.

## 4. Negative control and next decisive test

This rules out any method that gets a uniform small-frequency exclusion for arbitrary bounded neutral Wilson scalars merely from a strictly positive **nonvanishing total physical spatial action**, a full normalized partition, and lack of nontrivial flux. Strong mixing of kinetic eigenvectors is allowed: no assumptions about their phases, closeness or gaps go into the bound. In the resulting heavy-rotor family the signed even scalar is connected but still populates a forward band of order epsilon. The result does **not** model fixed physical spatial volume, logarithmic isotropic refinement, the complete native normalized scalar stress, its Ward budget, or a physical Yang–Mills threshold. It is complementary to Maxwell, logarithmically soft, hidden-state and coherent-curvature controls; it is not a counterexample to the Clay statement. Do not grow this fixed square by merely optimizing its constants. A viable physical argument must quantify actual magnetic stiffness/transition matrix elements at fixed spatial separation or exploit a verified suppression specific to the globally matched native source.

The [diagnostic](verify-wilson-rotor-fixed-magnetic-tilt.py) compares the spectral moments to direct commutator norms and repeats at two sine cutoffs on 24 Hamiltonian pages (including g=4). The measured forward mass in [0.05 epsilon,8 epsilon] ranged from 0.00261265 to 0.25 on those pages; these are not bounds on the full family. It also compares nine discretized compact Wilson transfers with the corresponding Hamiltonian pages; each sequence of three levels reduced the largest relative error of the two normalized moments by more than tenfold. It uses SciPy floating point, a finite projection, and excludes numerical nulls; none of these computations is the proof or independent referee review. No manuscript or scientific priority claim.
