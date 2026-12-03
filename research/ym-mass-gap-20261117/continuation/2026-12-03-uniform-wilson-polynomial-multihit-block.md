# Uniform polynomial multihit for a growing nonadjacent Wilson link block

December 3, 2026 UTC. Track A / C. Preserve the full original homogeneous finite-regulator Wilson action, the original period, and the full retained exterior link law. This is an exact block reduction plus a uniform approximation for particular path observables. It does **not** prove an interacting block contraction. It complements [fixed-depth interior staple elimination](2026-12-03-wilson-interior-staple-moment-elimination.md) and [the actual above-one mean detour gain](2026-12-03-actual-wilson-mean-detour-gain.md).

## Single-link multihit without a rough-field exception

For a selected original link e condition on its six oriented staple targets and put S=sum_l z_l, b=beta |S|. The normalized conditional quaternion mean is
```
M_e = beta S F(beta² |S|²),      F(t)=I_2(sqrt(t))/(sqrt(t) I_1(sqrt(t))),  F(0)=1/4.
```
There is no division by |S|. This is classical SU(2) multihit; see [the SU(2) multihit formula](https://arxiv.org/pdf/hep-lat/9902002#page=6) and [DLMF Bessel products](https://dlmf.nist.gov/10.21.E15), [derivatives](https://dlmf.nist.gov/10.29.E2). Taking the logarithmic derivative of I_1(z)/(z/2) gives F(t)=2 sum_j (lambda_j+t)^(-1), with lambda_j=j_(1,j)^2, the squared positive zeros of J_1. The coefficient of t in the product is 1/8, so sum_j lambda_j^(-1)=1/8. Termwise differentiation is justified by normal convergence away from the negative poles.

Take B=36 beta² and x=2t/B−1. For lambda>0 write rho=(sqrt(lambda+B)−sqrt(lambda))/(sqrt(lambda+B)+sqrt(lambda)). The Poisson kernel gives the uniformly convergent single-pole expansion
```
1/(lambda+t) = [1+2 sum_(k≥1) (−rho)^k T_k(x)]/sqrt(lambda(lambda+B)).
```
The absolute sum is 1/lambda (evaluate with signs aligned at x=−1). The degree-d tail in sup norm is 2 rho^(d+1)/[(1+rho)lambda]≤rho^d/lambda. Therefore the polynomial P_d obtained by summing all poles then keeping degrees ≤d obeys
```
sup_[0,B] |F−P_d| ≤ (1/4) exp[−c d/(1+beta)] .
```
Here rho is largest for the first pole, and −log rho≥2 sqrt(lambda_1)/sqrt(lambda_1+B). Absolute coefficient sums justify interchange; the summed Chebyshev coefficient budget is 1/4. No coefficient bound in the monomial basis is claimed. Put delta=6 beta exp[−c d/(1+beta)]/4. Then ||beta S P_d−M_e||≤delta on all staples, and the polynomial vector Mhat_e=beta S P_d/(1+delta) has norm ≤1 and differs from M_e by at most 2delta. Only powers of the fixed exterior relative-staple traces enter P_d; there are no longer paths in the input stencil.

## A block can grow with the lattice spacing while retaining the true exterior

Choose any set E0 of original links such that no Wilson plaquette contains two links of E0. Condition on **all** original links outside E0. Under the original product-Haar formulation with every Wilson action factor present, the selected conditional density is exactly a product of its single-link densities. This is true for arbitrary retained fields, with no assumption on their joint law. One macroscopic example on an even periodic lattice uses one link orientation and selects links whose transverse base-site parity is even, restricted to the relevant interior. Opposite parallel edges on a containing plaquette have opposite transverse parity. More generally the plaquette-conflict graph has maximum degree at most 18 (six incident plaquettes, three other links each), so one can always extract at least 1/19 of any finite designated candidate links in such a single layer. Marginalizing the layer changes the effective interaction; the same argument cannot be transferred automatically to the next color.

Take an ordered Wilson word W in link quaternions or their inverses, with each selected link appearing at most once in that word (other links can repeat). Before substitution an inverse is written as quaternion conjugation, which is real-linear; nonunit mean vectors are never inverted. Conditional independence and multilinearity give the exact conditional word by replacing all selected factors simultaneously by M_e or their conjugates. Both exact and approximated factors have norm ≤1. Thus telescoping yields
```
|| E[W|E0 complement] − What ||_infty ≤ 2 delta #E0-hits(W).
```
The scalar traces obey the same error, independently of the number of unmarked links. This extends by linearity to a signed linear combination of such traces with cost 2delta times the sum of absolute coefficients times each number of hits. It does not extend to nonlinear products with repeated selected variables by separately averaging the factors.

If a real centered signed source F is away from the selected links and its full stencil is in one open reflection half, with the complete test word and all affected staple stencils wholly in the opposite open half, the error in the original signed pairing is at most the last uniform bound times sqrt(E[F theta F]). This is the actual reflected source budget and needs no coincident variance. For at most polynomial growth in hit counts, coefficient envelopes and that reflected cost, beta=O(log(1/a)) permits an O(log²(1/a)) degree achieving any preassigned positive mesh power in the total error. This is a simultaneous result. It does not multiply dependent successive-step errors or suppress the mean response on the retained block.

## Scope controls and verification

If two selected variables share a Wilson face, the factorization can already fail in the two-link compact fixture with density proportional to exp(beta Re(XY^-1)) on independent Haar X,Y. Each marginal remains Haar, but E[Re X Re Y]=r(beta)/4 by conditional single-link integration; the product of the two means is zero. If a variable is hit twice even in an independent conditional block, E[U U^-1]=1, whereas filling each occurrence with the mean and its conjugate gives |M|²<1 at finite field. Neither issue is resolved by increasing polynomial degree.

Independent internal referee checked the Chebyshev estimate, contractive vector rescaling, full conditional factorization and reflection boundaries. [Fixtures](verify-wilson-block-multihit.mjs) check 64 exact noncommuting quaternion-word identities and 840 scalar pole-tail cases plus the repeated-link counter. This is not a simulation of Wilson spatial attenuation. The actual retained loop response, including its correlated exterior mean, is the next unpaid term and may carry low physical weight. No infrared claim or scientific novelty for multihit itself.
