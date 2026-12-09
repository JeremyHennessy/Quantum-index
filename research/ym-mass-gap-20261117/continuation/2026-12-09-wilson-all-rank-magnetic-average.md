# All-rank magnetic averaging pays an effective thermal-rank cost

December 9 UTC · Track A C/D1 · exact compact Wilson transfer and two falsification controls. The [single strict rank-cut estimate](2026-12-06-wilson-magnetic-rank-cut-coupling-average.md) leaves pairs on the same side of its cut unaccounted for. Cover **every** unequal pair in the original-period magnetic response, including persistent degeneracies and arbitrarily high common energies, by a positive sum of rank-cut curvatures. The cost is a weighted rank-slope change, not an assumed gap. It can be localized on exact conserved sectors; without genuine reduction it need not be local. The actual fixed-square Wilson rotor now disproves a uniform averaged small-band bound for this full-source family if the rank cost is simply dropped.

## 1. Original normalized period and true magnetic packet

Fix a compact finite spatial Wilson page and lattice time a. Let V be a fixed bounded real gauge and center invariant spatial multiplication score, e.g. the literal sum of specified plaquette traces with real coefficients. All pre-existing magnetic factors commute with it. Let g be a physical coupling parameter for this one direction, J=(g0−rho,g0+rho), and put
```
T(g) = exp(a(g−g0)V/2) T(g0) exp(a(g−g0)V/2),
A(g) = T(g)/||T(g)||,  L=Na,  Z_N(g)=Tr A(g)^N.
```
Use the positive supported physical space. This is the exact Wilson variation of only the specified spatial plaquette weights in all time slices, not spectral perturbation of an auxiliary stochastic update kernel. For each g retain that page's original period and normalization. This physical parametrization differs from the dimensionless t=a(g−g0) in the earlier single-cut result.

Let [E_nu] be an orthogonal countable decomposition into common reducing spaces of T(g) and V, including the trivial decomposition E=I. Actual examples are the physical center sectors, kept with their original probabilities. Write lambda_(nu,i) for descending eigenvalues of the raw T(g) in a sector, kappa_(nu,i)=log(lambda_(nu,i))/a and
```
p_(nu,i)(g) = lambda_(nu,i)(g)^N / Tr T(g)^N,
omega_ij(g) = kappa_(nu,i)(g) − kappa_(nu,j)(g),   i<j.
```
These are the true positive physical transition frequencies; a vacuum relative translation cancels. No coupling or thermal energy is replaced by a rank label.

Use the real reflection-even time coefficients alpha_s=alpha_(h−1−s) in h consecutive transfer steps, with N>2h and the required blank clearances (coefficients can vanish in the blank). The native magnetic block is
```
P_alpha = sum_(s=0)^(h−1) alpha_s A^s [a(VA+AV)/2] A^(h−1−s),
B_alpha = a sum_s |alpha_s|.
```
This is the actual derivative of each spatial half-action pair, with the unmarked vacuum normalization used for the whole block; differentiating that scalar would change only zero frequency. It is a special complete block for the chosen spatial perturbation, **not** the complete scalar stress. For a directed unequal pair with r=lambda_j/lambda_i<1, the forward weight of the two repeated reflected blocks is
```
w_ij(g) = p_i(g) |V_ij(g)|^2 |a(1+r)/2 sum_s alpha_s r^(h−1−s)|^2
       <= B_alpha^2 p_i(g)|V_ij(g)|^2.
```
The formula follows by dividing the marked entry by the lower physical energy endpoint's unmarked h-step amplitude. Thus the common energy appears only through the exact original Gibbs weight. A symmetric midpoint spatial multiplier instead of the pulse satisfies the same statements with B_alpha replaced by one through its factor r^(h/2). No use of a coincidence term, of the equal-energy plateau, or of only a vacuum leg.

## 2. A weighted sum that covers the full strictly positive spectrum

For k>=1 within a sector write F_(nu,k)=sum_(i<=k) kappa_(nu,i), and
```
D_(nu,k)(J) = F'_(nu,k)(sup J −) − F'_(nu,k)(inf J +) >= 0 .
```
At a strict cut kappa_k>kappa_(k+1), the [previous contour derivative](2026-12-06-wilson-magnetic-rank-cut-coupling-average.md#actual-transfer-and-rank-cut-curvature), with physical g scaling, gives
```
F'_(nu,k)=Tr(P_(nu,k) V),
F''_(nu,k)=a sum_(i<=k<j) coth(a omega_ij/2)|V_ij|^2 .
```
This uses the standard eigenprojection differential (compare [Magnus, Theorem 2](https://www.janmagnus.nl/papers/JRM011.pdf)), and does not differentiate across equal eigenvalues. Exterior powers make F convex even at a crossing: F=(2/a)log||wedge^k(T(g0)^(1/2) exp(a(g−g0)V/2))|| and the Hadamard three-lines bound applies because the imaginary factor is unitary on the exterior power. The slope range is contained in [k inf V_nu, k sup V_nu] by comparing the norm on shifting g, hence 0<=D_(nu,k)<=k osc(V_nu) where V_nu=V restricted to the sector. The positive distributional curvature measure on J dominates the continuous strict-cut density extended by zero off the strict set. If the entire sector is finite-dimensional and k is its dimension, its curvature is zero, and that last cut is never needed.

For any unequal pair choose **the last index k of the entire lower-energy eigenvalue cluster** containing i. A positive eigenvalue of a compact operator has finite multiplicity, so k is a finite strict cut; p_k=p_i exactly. If multiple pairs use this same k, they appear as distinct terms of its positive across-cut sum. This pays all pairs by a single assignment, retaining actual ties without ignoring them. Using a coth(a omega/2)>=2/omega gives, pointwise at the defined strict densities C_(nu,k),
```
sum_(nu, i<j, omega>0) w_ij/omega
  <= (B_alpha^2/2) sum_(nu,k) p_(nu,k)(g) C_(nu,k)(g).
```
No issue at crossing atoms arises because the weight being bounded counts unequal transitions only and we use just the positive strict-set densities.

Compare weights at any g in J to the actual chosen base g0. The spectra of e^(a(g−g0)V/2)T(g0)e^(a(g−g0)V/2) agree on nonzero values with those of T(g0)^(1/2)e^(a(g−g0)V)T(g0)^(1/2). The positive order sandwiches the latter between e^(−a rho||V||)T(g0) and e^(a rho||V||)T(g0), on each reducing sector. Min–max and summing Nth powers give p_(nu,k)(g)<=e^(2L rho||V||) p_(nu,k)(g0) with the full normalization. Tonelli therefore gives the new all-rank bound
```
∫_J sum_(nu,i<j,omega>0) w_ij/omega dg
 <= (B_alpha^2/2) e^(2L rho||V||)
       sum_(nu,k) p_(nu,k)(g0) D_(nu,k)(J).                 (1)
```
The integral of the **entire** positive band 0<omega<=Omega is at most Omega times this right side. The factor can be bounded by replacing D_(nu,k) by k osc(V_nu), but that forfeits the actual slope cost. All formulas are at one declared period L, without independence, a short trace or a small global heat assumption. At a fixed regulator N>=2 the single-ordered-rank bound is finite, since writing s_i=lambda_i^(N/2) gives sum i s_i² <= ((sum s_i)²+sum s_i²)/2 by ordering; the raw finite-page transfer is trace class. This convenient sufficient estimate is not proposed as a uniform physical-volume hypothesis.

**An exact locality check.** If T=T_active tensor T_spectator(g-independent) and V=V_active tensor I, use the genuine reducing spaces for an orthonormal eigenbasis of the spectator. Each F slope is then identical to the active slope (the spectator contributes only a g-independent scalar), and p_(nu,k)=p_spectator,nu p_active,k. The refined right side of (1) is exactly the active bound, even for arbitrarily many independent gapped spectator spins. Without those cuts, the unconditioned effective rank R=sum i p_i is >=1/(4 max_i p_i): the first floor(1/(2 max_i p_i)) indices carry at most half the weight. With m thermally occupied independent copies the max weight is proportional to p_max,spectator^m, so that crude cost grows exponentially despite the source being local and its response unchanged. Flux restrictions in Wilson are exact, but they do not provide independent spectator labels for correlated interacting neutral fields. Arbitrary wire tags or conditioning are not common reducing spaces; do not apply this factorization to them.

## 3. Decisive controls: neither uniform rank-free averaging nor a native point follows

**The actual Wilson rank cost cannot simply disappear.** Use the [strong-tilt heavy rotor](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) at fixed L and a whole fixed interval 0<g1<g<g2<infinity. Its proof makes the constants uniformly positive on this interval: select the short comparison time using g2, the common-energy tail cutoff using the same upper bound, and the small/big frequency threshold using the resulting uniform moment bounds. The order is a=L/N->0 at fixed epsilon, then epsilon->0, and the true magnetic factor per step remains u=ag. That result supplies a forward mass >=c in a common shrinking interval [k epsilon,K epsilon] for the normalized spatial multiplier. For a nonnegative even pulse of fixed limiting duration and weight B_alpha bounded below, its block factor on this band is >=B_alpha e^(−a(h−1)K epsilon)/2, so the actual literal magnetic pulse retains this lower order. One can choose all coefficients one on a symmetric inner time window and use adjacent blanks. Fatou in g, after the pointwise a-limit lower bound, gives a uniform positive lower bound on the integral of the band mass over [g1,g2]. In particular no page-uniform bound of form C Omega, with bounded C depending only on the local mark size, the positive fixed L and the declared magnetic interval, can hold in this actual anisotropic Wilson family. It would vanish at Omega=K epsilon. The right side of (1) must therefore pay at least order epsilon^(-1) on this limit in that family; the crude effective rank is itself of that order. To see the latter at fixed epsilon first pass to the Dirichlet H(g)=-epsilon²d²/dtheta²−g cos(theta) comparison using the same ordered eigenvalue plus Gaussian tail proof, now multiplying each summand by its index (the beyond-b geometric tail is still negligible). For its Gibbs law the normalized first rank moment is Theta(epsilon^(-1)) by min–max against epsilon² n²±g, total weight Theta(epsilon^(-1)) and first rank-weighted weight Theta(epsilon^(-2)). This is a real failure of extending the prior finite-rank corridor into an **unpriced** all-rank bound, not an isotropic continuum obstruction or a claim that the required weighted native bound is false.

**No fixed-coupling estimate even when ranks are bounded.** With a=1, T(0)=[[1,delta],[delta,1]], V=diag(1,−1), the two raw eigenvalues under the same sandwich are cosh(g)±sqrt(sinh²(g)+delta²). The squared offdiagonal V entry is delta²/(sinh²(g)+delta²). At g=0 the positive frequency is 2 delta+O(delta³) with forward weight tending to 1/2 at fixed L; for |g|<=delta/4 the weight is bounded below and frequency is <=3 delta for small delta. Thus even bounded effective rank gives no pointwise conclusion from the average, and the averaged power Omega is generically sharp. This finite positive-kernel example is not a Wilson action. It complements the prior rank-cut avoided-crossing control with an explicit weak-band averaged lower order.

The original inverse-5/2 invariant-mass moment and common positive threshold are unpaid. Our chosen mark is a spatial derivative and has no demonstrated bound or cancellation for the full normalized stress's temporal and genuinely independent interacting pieces. A new proof must exploit fixed-coupling dynamics or actual source-specific suppression of correlated neutral mean/bridge, not combine more rank corridors or average over the required native coupling. All earlier Maxwell, log-soft, hidden-state, sign, curvature and rare-amplification controls are unchanged.

[Independent computational reconstruction](verify-wilson-all-rank-magnetic-average.py): 21,815 exact unequal pairs charged through strict cuts, including tied spectra; three finite Wilson square Galerkin pages and fifteen curvature integrals; one hundred avoided-crossing and ten gapped spectator checks. Galerkin and quadrature are finite floating-point diagnostics, not the proof or an independent mathematical referee. No manuscript or priority change.
