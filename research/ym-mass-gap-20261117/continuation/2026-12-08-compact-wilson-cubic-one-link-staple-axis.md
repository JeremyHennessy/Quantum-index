# Exact one-link Wilson elimination leaves a nonzero cubic staple-axis term

December 8 UTC · C/D1. The [growing-cavity thermal covariance](2026-12-08-growing-wilson-cavity-cubic-ambient-covariance.md) did not establish a physical estimate. Here eliminate the hinge link of each ordered three-face corner **exactly** in the original Wilson law. The conditional isotropic term becomes a signed difference of two exterior loops. The conditional staple-axis contribution is not a contact term just by one-link averaging: it survives at full thermal order on a compact noncommuting exterior. No Gaussian chart or small deterministic plaquette assumption is needed for the exact identity.

## The actual three-face geometry, with signs

Use a single term of the [transported compact cubic](2026-12-08-compact-wilson-cubic-harmonic-projection.md), with x and distinct i,j,k. Put y=x−e_j, z=y+e_i, w=x+e_i and W=U_i(x). Set B=U_j(y)^{-1}U_i(y), J=U_j(z), and define the exterior quaternions
```
a = U_k(w) U_i(x+e_k)^{-1} U_k(x)^{-1},
b = (BJ)^{-1},
C = B P_jk(z) B^{-1}.
```
Then the first ordered input has curvature Im(Wa), the second has Im(BJW^{-1})=−Im(Wb), and the third has Im C. In particular the two first faces share W; the third (including its chosen rooting B) does not involve W. The literal signed cubic term in the exact compact expansion is
```
2 D(W),    D(W)=det(Im(Wa),Im(Wb),Im C).
```
The exact quartic-order compact error established in the prior expansion remains a separate term. No floating sign or replacement by a product of unoriented real traces is used.

## Exact original-law staple conditioning

Let ℋ_W be all raw links except W, on a compatible four-dimensional torus so the six incident faces are distinct and each contains W only once. Both a and b are among the six oriented staples a_l for which the Wilson face price is 1−Re(Wa_l), with inversion of the complete plaquette if needed. The conditional density is proportional to exp(β S·W) with S=Σ_l a_l^{-1} as a four-vector. Put n=S/|S| for |S|>0 and κ=β|S|. For κ>0 let m(κ)=E[n·W | ℋ_W] and c(κ)=m(κ)/κ, with c(0)=1/4. On S³, invariance around n and one integration by parts with the infinitesimal rotation from n to an orthogonal coordinate give exactly
```
E[W W^t | ℋ_W] = c I₄ + (1−4c) n n^t.
```
Indeed in the frame n=e₀, apply the rotation to W_j exp(κW₀) and integrate: E W₀=κ E W_j² (j=1,2,3). The longitudinal value follows by trace one. Also 0≤c≤1/4 by even tilt: weighting the Haar law of |W₀| by cosh(κ|W₀|) increases its second moment above 1/4. For κ>0, c≤1/κ. For |S|=0 the n term has zero coefficient and any choice of n gives the same formula.

At fixed exterior D(W) is a homogeneous quadratic form in the four coordinates of W. Its four-coordinate trace satisfies
```
Σ_(μ=0)^3 D(e_μ) = −2 Im(a^{-1}b) · Im C.
```
To check, change orthonormal basis by right multiplication by a so the first factors become the coordinates themselves and the second factors use the single fixed quaternion a^{-1}b. For d=a^{-1}b, the three imaginary-coordinate terms give Σ_j e_j×Im(e_j d)=−2 Im d, and the real-coordinate term is zero. Consequently
```
E[2D(W) | ℋ_W]
  = 2(1−4c) det(Im(na),Im(nb),Im C) − 4c Im(a^{-1}b)·Im C.
```
The last term is exactly −2c[Re(LC^{-1})−Re(LC)] with L=a^{-1}b. It is a difference of exterior loops weighted by the actual scalar staple length coefficient. The remaining first term is an exact bounded nonpolynomial function of the six retained staples and C, not an omitted error. This is a single-link identity using the same intrinsic integration-by-parts principle as [Abdelghani and Nissim](https://arxiv.org/abs/2309.07399); the general loop-equation method is not a novelty claim.

## Relative sizes in the original law and a surviving conditional test

On compatible native pages the marked real-price moments give ||P−1||_p=O_p(β^(−1/2)) and tails exp(−c′β) at any fixed positive chord. Since |S−6W|≤Σ_l |Wa_l−1|, the exterior event |S|<3 implies one incident actual face chord at least 1/2. Thus its original probability is exponentially small, without making assumptions on the other retained links. On its complement c≤1/(3β). Also |L−1|≤|Wa−1|+|Wb−1| and |Im C| is bounded by its actual plaquette chord. Hölder on the genuine Wilson law proves
```
|| 4c Im L·Im C ||_p = O_p(β^(-2)).
```
This uses the small exceptional probability only alongside bounded compact exterior quantities. Further, |n−W|≤(1/3)Σ_l|Wa_l−1|, by radial normalization relative to 6W; the inequality also holds for any n on |S|=0 since the sum is then at least six. Thus the unweighted staple-axis determinant is O_p(β^(-3/2)) and replacing its coefficient 1−4c by 1 costs O_p(β^(-5/2)) on the full actual law. In particular for any exterior-measurable G with finite L², the original separated pairing with the cubic can be replaced by the pairing with 2 det(Im(na),Im(nb),Im C) up to O(β^(-2)||G−EG||₂). The same statement holds for the complete compact commutator after summing its terms and adding the previously checked quartic error, provided G is exterior-measurable for each hinge. The conditional elimination can be done separately for each term; no factorization of the other exterior links is used.

The axis term cannot be removed as a uniform extra-order effect. Take the spatially constant compact links U_i=exp(t e_i), i=1,2,3 in orthogonal color directions, U₄=1, and use the exterior of one hinge for i=1,j=2,k=3. All incident plaquette chords are O(t²); |S|=6+O(t²) and n−W=O(t³). The latter follows from the exact one-link action gradient, which is O(t³) on that coherent family by the [compact directional calculation](2026-12-08-compact-wilson-directional-gradient-split.md): its magnitude is |S| times the sine of the angle to n, and n is already O(t²) close to W. The three source curvatures at W are of order t² with the preceding signs, and D(W)=8t⁶+O(t⁷). Replacing W by n changes it only by O(t⁷). At t=β^(-1/4), the conditional expectation of the signed cubic scaled by β^(3/2) tends to +16 on this prescribed exterior; the loop correction tends to zero after that scaling. This is a deterministic supported exterior control, not a claimed event probability or ambient covariance lower bound. Commuting one-color coherent fields instead give zero leading determinant; neither case settles how the original law couples distant exterior axes.

The exact elimination fails to remove the complete leading signed corner term. It identifies which conditional contribution must be carried into a many-link resummation; merely repeating the one-link mean replacement without controlling the remaining geometry and physically normalized coefficients is not an interacting long-distance bound. Full native stress, the first inverse moment and the mass gap are unchanged.

Verification: 2,048 quaternion trace contractions, 1,541 named compact path/sign checks, 48 independent polar quadratures of the conditional identity, five coherent-scale tests. Separate mathematical review pending; numerical quadrature does not replace the exact group identity.
