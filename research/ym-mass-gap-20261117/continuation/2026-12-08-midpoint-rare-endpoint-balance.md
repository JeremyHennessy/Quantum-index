# A bounded midpoint mark can acquire an unbounded balanced endpoint row

December 8, 2026 UTC · Track A C/D1 · finite, uniformly gapped, extensive product comparator. The [previous rare state test](2026-12-08-balanced-original-moments-obstruction.md) prescribed a balanced mark. It did not test the possibility that the full, correctly combined source, formed as an actual conditional midpoint mark, might automatically make its balance decomposition regular. It does not. The full mark here is bounded by one, but on one original-law endpoint row its balanced and endpoint parts separately grow as the logarithm of the number of spins. Their order-log pieces cancel in the combined mark. The one-site transfer is actual and strictly positive, the extensive system's gap is exactly one, the time and original period are fixed, and the thermal and vacuum **one-end** marginals agree exactly.

## Physical transfer and a real marked bridge

Take d independent spins in {−1,+1}, with single-spin symmetric transition kernel at time s>0
```
P_s(x,y)=(1+e^(−s)xy)/2 .
```
Use the tensor power (also denoted P_s) and counting-coordinate transfer with its constant positive normalized vacuum. The vacuum probability π is uniform, the selfadjoint generator H has the Walsh eigenvalues |S|, and its physical gap is 1 for every d. At any mesh a=t/m use the exact step exp(−aH), t=log 2, m any positive integer. Impose the original 4m-step periodic law. Its two half-arc endpoint law is μ(x,y)=P_(2t)(x,y)^2/Z, Z=Tr exp(−4tH)=(17/16)^d; by row symmetry μ has uniform x and y marginals. This comparison models positive physical time evolution in the ordinary sense of the [positive transfer formalism](https://bib-pubdb1.desy.de/record/396349), not the interacting Wilson theory.

For a bounded real slice variable F define the genuine midpoint mark G(x,y)=E[F(U_t)|U_0=x,U_(2t)=y]. Its actual marked operator is P_t M_F P_t. With q(x)=E_{P_(2t)(x,·)}G(x,Y)=P_tF(x), use the [exact balance split](2026-12-06-wilson-balanced-bridge-low-common-energy.md)
```
h=(I+P_(2t))^(-1)P_t F,        R(x,y)=G(x,y)−h(x)−h(y).
```
This is an exact identity; the mark is not simply assigned different artificial laws on different arcs. By constant projection and the true centered gap its finite-state formula is
```
h = (πF)/2 + Σ_{j≥0} (−1)^j P_((2j+1)t)(F−πF).
```
The series converges for each d. The signs matter: one cannot bound this resolvent in sup norm by the same L² spectral multiplier bound.

## Bounded probe doing the separation

Choose integer K≥3, d=16^K and z_j=2^(−2j−1). At a configuration with mean spin u, set F(u)=(−1)^j on |u−z_j|≤z_j/8 for j=0,…,K−3, and zero elsewhere. The windows are disjoint because z_(j+1)=z_j/4. This F depends on d spins, not a fixed microscopic support. Clearly |G|≤1 on the whole cut, including each original conditional row, and all original conditional exponential moments of the full mark are uniformly bounded.

Let x_* be the all-plus state. At time (2j+1)t it has independent spins of mean z_j and the variance of the sample mean is ≤1/d. For j≤K−3 the probability of missing its prescribed window is ≤64/(d z_j²) by Chebyshev. These bounds sum to at most 1/15 because d z_(K−3)²=1024 and the earlier terms decrease geometrically by 1/16. Hence the first K−2 signed **uncentered** terms in h(x_*) contribute at least K−2−2/15.

For a starting spin bias b∈[0,1], the two tail bounds used here can be made uniform. At time (2j+1)t the independent spin mean is b z_j; the chi-square divergence from uniform equals (1+b²z_j²)^d−1, by coordinate factorization. For j≥K we have d z_j²=(1/4)16^(K−j)≤1/4, so the error in a |F|≤1 mean is at most sqrt(2d) z_j, by Cauchy–Schwarz and exp(v)−1≤2v on [0,1/4]. The geometric sum for j≥K is 4/(3 sqrt(2))<1. The two intermediate centered terms each cost at most 2. In the first K−2 terms subtracting the constant πF costs at most 1, due to alternating signs, and the separate constant contribution costs at most 1/2. Therefore
```
h(x_*) ≥ K−9 .
```

## The large residual is also visible in the original conditional row

Under the actual thermal row μ(·|x_*) the spins of Y remain independent. Squaring each one-spin two-pad transition gives exactly the bias
```
b_* = 2e^(−2t)/(1+e^(−4t)) = 8/17.
```
After another (2j+1)t the mean of each spin is b_* z_j. For j≤K−3 it lies between the j-th and (j+1)-th window, at least z_j/8 away from every included window: 9/32+1/8 <8/17<7/8−1/8. This holds also at the last window when the next window is absent. Chebyshev now shows that each of these uncentered means has absolute value at most 64/(d z_j²). The same alternating-constant, two-intermediate-term and geometric-tail bounds give |E_μ[h(Y)|x_*]|<7. Thus
```
E_μ[R(x_*,Y) | x_*] ≤ 17−K .
```
For K>17 the uniform-in-endpoint original conditional L^p norm of the balanced part is at least K−17 for every p≥1 by Jensen, while the full mark's norm is at most one. It can similarly fail every finite exponential row envelope by Jensen. The same order grows in the endpoint sum with the opposite sign. The original midpoint and the actual source coefficients **must** be combined before applying such a row bound. Equal stationary one-end marginals, a uniform actual gap, and bounded G do not stop this artificial amplification; the distinction is in the conditional transition.

## Positive scope and what to test next

In this product model the growth is sharp up to constants. If a mark depends on only r coordinates, factorization gives exactly the r-spin evolution in the series, regardless of the number of spectators. Begin the chi-square tail at the first j with r e^(−2(2j+1)t)≤1/4; the remaining geometric sum is bounded by a time-dependent constant, and the preceding terms each cost ≤2||F||∞. This proves ||h||∞≤C_t(1+log(1+r))||F||∞. It extends to a sum of microscopic stencils by applying the bound separately and summing their norm budgets, with no volume trace factor from inactive coordinates. The lower bound proves the support dependence is necessary for general bounded block marks. It is **not** a lower bound for an additive sum of fixed-stencil Wilson marks. Artificially assuming independence of interacting exterior spins, or multiplying this bound by an unpaid physical normalization, would be invalid.

The lesson is narrower than a mass-gap result or a counterexample to Yang–Mills. It gives a regime where combining the parts cancels precisely the bad conditional row introduced by the split; it does not say that the complete physical low-frequency signal cancels. A sup row can be very rare: μ(X=x_*)=2^(−d). Neither positive spectral weight, the normalized native stress, selected Wilson spacetime profiles nor an inverse moment is determined here. It extends the previous abstract balanced-mark obstruction to genuine midpoint conditional formation, with a uniform physical gap, and separates a global bound from a microscopic support-based approach. Do not spend a further batch seeking a generic separate endpoint row bound. Re-enter the native calculation before endpoint balancing, using actual Wilson connected local-stencil differences (or a signed source-response identity retaining both components and their normalization).

**Verification:** [Fixture](verify-midpoint-rare-endpoint-balance.mjs): 466 tensor checks, 504 independent Walsh-resolvent identities, 6,090 exact original-row checks, 3,422 rational shell-separation checks 812 exact envelope checks, and 360 exact bounded midpoint and row-balance checks. An independent scaled-binomial computation reproduced 140 exact small distributions and passed eight large-size numerical checks (d=16^K for K=3,…,6); h(x_*) was approximately 1,2,3,4, and the conditioned other-edge expectation was below 0.01 in every fixture. Those numerical checks are consistency evidence, not the proof above. Separate referee pending. No priority, threshold, manuscript and production status changed.
