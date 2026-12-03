# Collective electric-label moments on ordinary Wilson cuts, with the complete signed source

December 3, 2026 • Track A / C,D1. This extends the [ordinary-cut tail candidate](2026-12-03-native-ordinary-cut-local-electric-tail-CANDIDATE.md): use an axis-averaged full exponential rather than a rank-fraction threshold. It controls collective selected-label events, possibly jointly on both endpoints, without an independent-field assumption or a global Gibbs energy bound. It is still not a statement about the physical energies of the full transfer.

## The gauge-invariant weight from an auxiliary raw-space deformation
At the same actual even period N=2L use the normalized positive transfer A (zero on the raw-space Gauss complement), Z=Tr A^N and β>0. Let I be any set of distinct spatial links on one ordinary slice, even adjacent ones. For imaginary rotations s_e≥0 let T_s=Σ_e s_e H_e where the independently chosen unit-axis left generators have weights −n,−n+2,…,n on label n. The reviewed analytic blank-step comparison is
```
K_s=e^(T_s) A,   ||K_s||_(S_N) ≤ e^C Z^(1/N),
C=(3/2)β Σ_e [cosh(4s_e)−1].
```
To be explicit: complexify only the selected endpoint factors; the odd Taylor terms are imaginary, the even real cost per face is at most β times cosh(Σ incident angles)−1. Convexity with four padded face entries and at most six faces incident at a selected link gives C. The positive original kernel then dominates |K_s(x,y)|/e^C pointwise, and the even alternating cyclic trace gives the Schatten bound. This is not PSD domination of complex kernels. Real torus weight projections continue analytically on the complex parameter ray and identify the exponential on the range of A, not as an operator on arbitrary raw-space vectors.

For a joint finite-label cutoff P_R fixing all selected labels at most R, the cutoff commutes with all these left torus weights. Thus
```
A P_R e^(2T_s) P_R A = K_s* P_R K_s ≤ K_s* K_s.
```
In particular the positive Schatten N/2 norms are bounded by e^(2C)Z^(2/N). Average these bounded sandwiches over independent Haar axes on the selected links; Schatten triangle plus positive order pass the bound to the average. On each irrep n, the average of the exponential is the scalar character divided by n+1. Thus the resulting operator is A (P_R M) A with the central ordinary-cut weight
```
M(n) = ∏_(e in I) φ_(n_e)(2s_e),
φ_n(t) = (1/(n+1)) Σ_(m=−n,−n+2,…,n) e^(tm)
        = sinh((n+1)t)/[(n+1)sinh(t)],  φ_n(0)=1.
```
All averaging is on the raw space for finite selected-label cutoffs; there is no assumption that the individual rotations preserve physical states, nor an unbounded axis integral outside a sandwich. The central weight and its bounded cutoffs themselves preserve Gauss. We conclude ||(P_R M)^(1/2) A||_(S_N) ≤ e^C Z^(1/N).

## Retain the actual signed packet and original period
For H=A^g B A^h, g,h≥1, g+d+h=L, use the complete signed B of width d. Assume its genuine padded source bound q_(p,x)=||W_x||_(S_(2p))/Z^(1/(2p)), W_x=A^x B A^(ℓ−x), ℓ=L/p−d≥0, fixed p≥2, as in the [qualified higher-budget argument](2026-12-03-native-higher-schatten-arcs.md). If using one marked endpoint, allocate x=max(0,ℓ−h). Using one actual blank for (P_R M)^(1/2) A and the same Hölder identity as in the candidate proves
```
Σ_n M(n) ||P_n H||_HS²/Z ≤ e^(2C) q_(p,x)².
```
The left sum is over orthogonal joint central label projections. The estimate holds first for finite selected-label cutoffs, then by monotone summation. The right cut is analogous by reflection.

There is also an exact **joint two-endpoint** version if ℓ≤g+h−2 (equivalently L/p≤L−2), with g,h≥1. For independently chosen sets and angles on the left and right call the weights M,U and costs C_left,C_right. Allocate x=max(0,ℓ−(h−1)). Use one real blank per side and factor the finitely cut off weighted H as
```
(M_R^(1/2) A) A^(g−1−x) W_x A^(h−1−ℓ+x)(A U_R^(1/2)).
```
The two residual powers are nonnegative and 2/N+(g+h−2−ℓ)/N+1/(2p)=1/2. Adjoint gives the right blank bound. After Hölder and independent monotone cutoffs, the joint mass Σ_(n,m) M(n) U(m)||P_n H Q_m||_HS²/Z is at most exp(2C_left+2C_right)q_(p,x)². This is a genuine joint bound on the same H, not a product of marginal probabilities. Without the two free blanks, do not claim this joint estimate.

## A thermal-scale collective cutoff
For n≥1 the second uniform weight moment is n(n+2)/3. When nt≤1, φ_n(t)≥1+x with x=n(n+2)t²/6≤1/2; log(1+x)≥2x/3. For nt≥1, convexity of log φ_n and its value zero at t=0 give log φ_n(t)≥nt log φ_n(1/n)≥nt log(7/6). Thus log φ_n(t)≥(1/9)min(n(n+2)t²,nt); n=0 is trivial. For β≥1 set all s_e=1/(8√β), k=|I| and define
```
X(n) = Σ_e min(n_e(n_e+2)/(16β), n_e/(4√β)),
2C ≤ c₀ k,  c₀=3(cosh(1/2)−1).
```
The last inequality is termwise from the cosh series. Consequently the mass of X≥z is at most q² exp(c₀k−z/9), and its joint-cut analogue uses X_left+X_right and k_left+k_right, with the same padding constraint. This pays an integrated collective activity event rather than requiring simultaneous hard labels or taking a union of individual tails. For thresholds n_e≥J_e one may recover the candidate's estimate from the ≥1/4 upper weight fraction on each link. No inference about a physical energy threshold follows from X; low X still allows many gauge-singlet and magnetic collective states.

## Verification and remaining gap
The earlier exact ordinary-cut fixture was rerun in its entirety (including 131,328 representation checks and 213,697 single-cut allocations). Independent adversarial review checked the real blank kernel norm, Schur averaging and cutoff domains, source padding at both cuts, and thermal-scale convexity. The attached [companion fixture](verify-native-collective-electric-moment.mjs) checks 257 exact second moments, 2056 character formulas and lower bounds, 40 thermal-cost comparisons and 238256 exact allocations for two cuts. Fixtures do not simulate Wilson fields. Complex extensions on compact groups and character methods are classical (e.g. [Hall's compact-group transform](https://www.sciencedirect.com/science/article/pii/S0022123684710640)); no priority for the combined estimate is asserted. The original full stress packet is retained where its separated budget is already qualified. What is not measured is the physical propagation, weight and source overlap of the retained neutral sector below these ordinary electric cutoffs. That is the next physical question, not sharpening the constants in this bound.
