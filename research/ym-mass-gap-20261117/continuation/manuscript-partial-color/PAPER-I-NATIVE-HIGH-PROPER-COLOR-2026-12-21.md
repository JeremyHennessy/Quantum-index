# Paper I: high proper-subset colors in every low state of the original isotropic Wilson transfer

December 21 UTC · Track B1 with a Track A cutoff application. This pairs the manuscript's low proper-subset deletion with a different, high-color bound, in the original kinetic midpoint and on the actual full low physical transfer band. It does not control the broad middle sector or certify originality.

## 1. Full original-step transfer and precise local comparison

Use SU(2), a periodic cubic spatial slice with each side at least five, and the isotropic Wilson action at β>0. Normalize away each common scalar one-link coefficient. On the physical Gauss space use `A=C^(1/2) M² C^(1/2)` at the original kinetic midpoint, with central convolution eigenvalues `r_j=I_(j+1)(β)/I_1(β)` on link highest weight j, and `M²=exp(−β Σ_p (1−Re U_p))`. This is the actual midpoint R R*, unitarily equivalent by the polar factor to the native site transfer R* R (both factors are injective, with dense range). Write Λ=||A|| and `Π_u=1_[Λ exp(−u),Λ](A)`, u≥0.

Choose any set V of marked vertices with disjoint incident link stars and let L be the union of those stars. Remove spatial plaquettes touching L **only in the comparison operator** A_out; let N_L be their number. Then `A≤A_out` by positive multiplication, and `N_L≤12 |V|` since the 12 elementary faces incident to each marked vertex exhaust the faces touching its star. Upstairs, `A_out=C_L ⊗ A_ext`; on the actual Gauss subspace its operator norm is still Λ_ext=||A_ext||. Indeed the exterior site sandwich has a strictly positive continuous kernel and a unique positive top vector invariant under every exterior gauge rotation. Applying the exterior midpoint factor maps that vector to a nonzero gauge-invariant eigenvector Ω_ext. The product with the constant function on L is physical, attains the upper norm, and is the following test in the actual A.

For fixed exterior links, the Haar average of Re U_p is zero for every removed plaquette, since at least one distinct link is integrated and the fundamental representation has zero Haar mean. Jensen gives
```
 ∫_L exp(−β Σ_removed (1−Re U_p)) dHaar_L ≥ exp(−β N_L).
```
In the actual Rayleigh quotient of `1_L⊗Ω_ext`, left and right C^(1/2) keep the L part constant; the normalized exterior expectation is Λ_ext. Consequently
```
     exp(−β N_L) Λ_ext ≤ Λ ≤ Λ_ext.
```
This is a *local* price, not the supremum-ratio cost 2βN_L, a global vacuum subtraction of all interactions, or a comparison of different thermal periods. Overlap among removed plaquettes causes no independence assumption: the one-point average is computed before Jensen.

## 2. Gauss enforces two kinetic tails, not one

At each marked star choose any nonempty proper subset S_v of m_v incident links, with `1≤m_v≤5`. Let Q_v project on highest weight at least n_v of its diagonal partial rotation, n_v≥1 integer, and set Q=∏Q_v. Different marked supports are disjoint, so the projectors commute. They commute with C, are invariant under the full Gauss actions, and commute with A_out. On a physical Gauss singlet the complementary subset has the same intermediate weight (SU(2) duality); hence on every contributing edge-label sector
```
   Σ_(e∈S_v) j_e ≥ n_v,       Σ_(e∉S_v at v) j_e ≥ n_v .
```
This is a constraint on both sides of the very same angular cut, not a tensorization of its probabilities.

Define `B_m(n)=r_q^(m-d) r_(q+1)^d`, with `q=floor(n/m)`, `d=n-mq`. The [modified Bessel Turán inequality](https://arxiv.org/pdf/1009.4814) gives log-concavity of r_j on j≥0; the normalized convolution has r_0=1 and r_j≤1, so r_j is nonincreasing (r_1<1 by strict positivity and its nonconstant character). Thus subject to Σ j_i≥n the maximal kinetic product is B_m(n): first reduce the total to n, then move one unit from a larger coordinate to a smaller one whenever they differ by at least two. These balanced sums can make a singlet on an isolated star by each side taking its maximal weight n before pairing; compatibility elsewhere is not required for our upper bound. Disjoint stars pay all the corresponding link factors once. On the true Gauss space,
```
 ||QΠ_u||² = ||QΠ_uQ||
    ≤ exp(u) ||Q A Q|| / Λ
    ≤ exp(u+β N_L) ∏_(v∈V) B_(m_v)(n_v) B_(6−m_v)(n_v).
```
The first inequality is the actual A≥Λ exp(−u) Π_u; the upper uses A≤A_out compressed by Q and the exterior norm. Cap the final answer by one. This keeps all physical states and multiplicities in that band, no estimate on its rank. It uses neither a charge-energy denominator nor a pointwise sign of the projected kernel.

## 3. Explicit cut and consequence

The power series for I gives `r_j ≤ (β/2)^j/(j+1)!` by comparing termwise to I_1 and using `(k+1)!/(k+j+1)!≤1/(j+1)!`. The elementary factorial bound and convexity of x log x imply
```
 B_m(n) B_(6−m)(n) ≤ [e² m(6−m) β² / (4 n²)]^n.
```
At fixed β, this is a squared-norm upper tail with `−2 n log n+O_β(n)` log scale for one star, not an asymptotic equality. Uniformly at β≥1 take n_v≥ceil(12β). Since m(6−m)≤9 and `e²/64<e^(−2)`, the exact original-step tail obeys
```
 ||QΠ_u||² ≤ min(1, exp(u−12β |V|)).
```
On a fixed large eligible set of separated stars, the joint projector onto at least k high tests is bounded in form order by the sum over all k-subset intersections. Hence its squared norm on Π_u is at most `min(1, binom(|V|,k) exp(u−12β k))`. This is rank-free and still uses the original transfer and normalization. It is a usable control for controlling numerous high partial labels across a low band, not by itself an eigenvalue comparison for deleting both low and high noncommuting cuts, nor a same-period signed thermal estimate.

## 4. Priority and physics limits

- [Draper–Gupta, arXiv:2610.23681](https://arxiv.org/pdf/2610.23681), §3.2 (47)–(48), §3.3 (49)–(50) and §5.1: genuine seam observables for link irreps and specified whole-star singlet/multiplicity states; SU(3) relative vacuum content estimated with anisotropy and weak-coupling/Monte Carlo. Credit projector, signed seamed weight and site-intertwiner concepts. These formulas do not give the full physical-band joint **high proper-subset** operator bound. This result does not produce their relative vacuum probability estimates or apply to their SU(3) model as written.
- [Liang–Qian, arXiv:2611.14188 v3](https://arxiv.org/pdf/2611.14188), (13)–(16), (35)–(37) and §8.2: entire vacuum-relative window, no dimension factor, factorial electric-wall control and stronger dynamical/precision conclusions, in fixed-regulator compact U(1) Hamiltonian zero-flux theory. Their key inputs are a one-link flux selection rule, Gauss return-flow floor and a separated Sylvester recursion. Our high SU(2) partial angular cut instead uses both recoupling sides, the actual isotropic step's exact Bessel multiplier and positivity against a local deletion comparison; it does not carry their lower bounds or dynamics. [Tong et al.](https://quantum-journal.org/papers/q-2022-09-22-816/) credits rigorous high local-number truncation and Hamiltonian/eigenstate control, not this isotropic midpoint inequality.
- The branch's [aggregate high electric estimate](../2026-12-02-actual-aggregate-kinetic-cut-through-physical-gaps.md) pays full-period signed-source price at a whole-slice threshold; [local-spin factorial control](../2026-12-19-wilson-factorial-local-spin-tail.md) is continuous time. Neither supplies the displayed local proper-cut Gauss-balanced native Bessel product. The [low soft-score bound](PAPER-I-SOFT-DENSITY-PRIORITY-2026-12-21.md) has different geometry and pays low proper-subset thresholds plus identical-period signed source; the present high result does not pay that thermal claim.
- Classification: nontrivial local finite-regulator extension, priority unresolved. No new manuscript readiness status. Low physical energies can still be carried in the entire broad remaining color range; the normalized stress source owes both common hot energies and low infrared response. Nothing here distinguishes Maxwell's critical moment, logarithmically improved gaplessness or a hidden neutral threshold. No closing of D1, D2/E.

[Reproducible fixture](verify-paper-i-native-high-proper-color-2026-12-21.mjs) passed 79819 checks of fixed rational log-concave optimizing weights, exact Clebsch–Gordan complementary constraints, incidence counts and the cutoff algebra. These are inner consistency checks, not peer review.
