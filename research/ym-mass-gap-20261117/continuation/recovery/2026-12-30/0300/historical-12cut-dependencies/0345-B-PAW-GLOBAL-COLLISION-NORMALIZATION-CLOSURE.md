# Track B — all-grade genuine paw closure by the d-cap split and collision-unit central detector

2026-12-29 03:45 research. This combines the established *global* 0245 two-center normalization and ordinary d-cap theorem with the exact three-root rational decomposition of 0330. The new step is to apply only T_XT_Y to the original normalized relation and transfer regularity from the resulting literal Z-spoke expression back through a unit central-pair detector at **every** possible leaf-pair collision. This is a proof for original invariant relations at all native moving grades, not a grade census. The argument avoids the additional ordinary-S normalization of each other finite row and thus bypasses its previously unpaid hypothesis (0315). No claim on the perfect-matching complement, 13–15 genera, worldwide originality, or physical spectrum.

## 1. Reconstruct exactly the genuine normalized relation

Use X,Y,Z centers, a,b,d leaves as 0245, selected XY,YZ, nine spokes, ab. Set n≥16, q=floor(n/8), m=n−q, r=q+1. Original relation is

   [XY]^m U + [YZ]^m V + [ab]^m A + Σ_(C∈{X,Y,Z},u∈{a,b,d}) [Cu]^m B_Cu = 0

with *actual* invariant multidegree residual coefficients: m removed from the edge slots, q there, n elsewhere. All matching boundaries are literal invariant residual boundary maps. Let T_C=(a·∂_C)^r(b·∂_C)^r(d·∂_C)^r.

By 0245 sections 1–3 and 0230 detector (including exact n16 isolated deficit review), subtract actual ab matching boundaries to make T_Z U=T_X V=0 and T_XT_YT_Z A=0. These are genuine invariant identities, not generic equalities. The 0245 ordinary d∞ cap conclusion is that the dehomogenized A (five affine variables, d∞) has **each monomial** with at least one center exponent ≤q, i.e. A in ordinary sum of three center d-caps. Importantly it does not imply invariant cap sum and we do not use that stronger statement.

## 2. The ordinary d-cap split is sufficient for the needed derivative without invariant gluing

Work over R=C[a0,a1,b0,b1,d0,d1] and its localization O_p at any of three principal height-one leaf primes p=[ab],[ad],[bd]. The coordinate d1 is a unit in every O_p. Choose the determinant-one frame

    g_d = [[d1, -d0], [0, d1^-1]],   g_d d = (0,1).

Its entries and inverse are regular in O_p; it depends only on d. In this frame A's genuine invariant polynomial equals the homogenization of its d∞ affine polynomial, with the original individual active weights (n,n,n,q,q). Partition the ordinary affine monomials among any available center cap. Homogenize each part in the same actual multidegrees and apply inverse frame. This gives a regular (not required invariant) decomposition

    A = [Xd]^m A_X + [Yd]^m A_Y + [Zd]^m A_Z

over O_p[X,Y,Z]. Indeed exponent ≤q on center's second coordinate leaves at least m powers of its first coordinate; frame first coordinate is precisely [Cd]=d1 C0−d0 C1. The residual degree of that center is q. Both leaf coordinates after frame are also regular; no division by [ad], [bd], or [ab] occurred. Thus T_X kills first part, T_Y kills second, because each includes r directional derivatives along d, which kill the bracket multiplier and annihilate any degree-q residual. T_XT_Y acts on the third part without differentiating [Zd]^m, leaving

    T_XT_Y A = [Zd]^m D,   D regular in O_p[X,Y,Z].

This conclusion requires only ordinary d-cap membership, not the vanishing of its invariant translation-gluing obstruction. Crucially the derivative removes precisely the two problematic center cap terms.

## 3. Apply the two-center derivative to the true original relation

Set F_XY(C)=T_XT_Y([XY]^m C), a linear map on the X,Y homogeneous degrees q,q with coefficients in R, with outputs of degrees n−3r each. T_XT_Y kills all X/Y spokes; it kills the other central row [YZ]^m V because T_X V=0 and [YZ] independent of X. Hence the actual remaining equation over any O_p is

    F_XY(U) = −Σ_u [Zu]^m T_XT_Y B_Zu − [ab]^m [Zd]^m D.

Each right-hand coefficient is regular and homogeneous of degree q in Z; T_XT_Y does not differentiate Z. Consequently F_XY(U) lies in the ordinary regular **three literal Z-root spaces**, with no invariant decomposition needed.

Since T_Z U=0, 0330 gives a unique rational root-space decomposition over the fraction field of leaf variables,

    U = Σ_u [Zu]^m C_u.

Here each C_u polynomial in the untouched X,Y,Z slots, with rational coefficients in leaf coordinates only; its degrees X,Y,Z are q,q,q, and the correct remaining leaf degrees follow uniquely from original rescalings. Rely on the exact binary root-space decomposition coefficientwise in untouched variables: over fraction field its matrix is independent of X,Y, so rational extraction introduces only leaf coefficient denominators. The derivation F_XY commutes with [Zu]^m and with every denominator of C_u (depends only on leaves). Thus F_XY(U)=Σ_u [Zu]^m F_XY(C_u). Binary Z-root uniqueness over the fraction field identifies each F_XY(C_u) with the corresponding regular coefficient in the explicit derivative equation above. In particular each is regular at every p. This is now an actual global condition on principal parts, not merely local T_Z kernel membership.

## 4. Isolated central-pair map has a unit minor at every leaf collision

Reduce F_XY modulo one of p=[ab],[ad],[bd]. Over its residue field two leaf directions are proportional with nonzero scalars and the third is independent. Change binary frame to send the repeated line to e0 and other line e1. Nonzero leaf scalar factors, bracket determinant factors, and invertible domain/codomain binary basis changes do not affect rank. Hence F_XY specializes to

    ∂_(X0)^(2r) ∂_(X1)^r ∂_(Y0)^(2r) ∂_(Y1)^r ([XY]^m C)

on bidegree q,q. Decompose C into lines s = total exponent X1+Y1, 0≤s≤2q. Each line has h_s=min(s,2q−s)+1 columns indexed i=max(0,s−q),...,min(s,q), where i is X1 exponent. After multiplying the bracket, pre-derivative total exponent M=m+s in X1,Y1. The actual surviving X1 exponent k must satisfy r≤k≤n−2r and r≤M−k≤n−2r. Since M=m+s, its range is exactly

    s+q+2 ≤ k ≤ n−2q−2.

Length L_s=n−3q−s−3. For n≥8q,q≥2 there are at least h_s rows (check s≤q and s≥q separately; minimum L_s at s=2q≥3q−3; this is ≥q+1 for q≥2). Each surviving derivative multiplies row by nonzero integer factorial factors. The coefficient matrix before these row scalars has entries ±binom(m,k−i) (signs can be removed by row/column orientation), with distinct lines still distinct after derivatives.

Take h_s consecutive allowed k. All relevant k−i between 0 and m. Write i=i0+j, z=k−i0. Divide row by binom(m,z), and multiply by rising product (m−z+1)_(h_s−1). Then column j becomes function

    p_j(z) = falling(z,j) * rising(m−z+1+j,h_s−1−j),

a polynomial of degree ≤h_s−1. These polynomials are a basis: evaluation at integer z=0,...,h_s−1 is triangular and diagonal p_j(j)=j! rising(m+1,h_s−1−j)≠0. Therefore evaluation on the selected h_s distinct row points is invertible by Vandermonde. Every line injective, hence F_XY injective after reduction at all three leaf-pair collision divisors. This is a true **isolated** pair-unit detector; no joint pair overlap estimate or rank extrapolation needed in this step.

Consequently over O_p some maximal column minor of the R-defined F_XY is a unit. Extract a left inverse over O_p using that minor. The residual Z-degree-q slot is merely a tensor coefficient space and is untouched by this linear map. Because F_XY(C_u) is regular, we infer C_u regular at p. This holds at p=[ab],[ad],[bd] independently. Transformations sending the repeated line to e0 are needed only to prove residue-field rank; we did not divide denominators in the actual polynomial map.

## 5. All three canonical pair collision defects vanish, and this closes original paw

0330 showed the unique rational C_u can have poles only at the three leaf-pair divisors: at every other height-one prime root vectors remain projectively distinct and root-space column minor is a unit. Section 4 eliminates all three remaining possible poles. Hence each C_u has polynomial leaf coefficients by UFD of R; genuine multihomogeneity and simultaneous invariance follow from uniqueness of decomposition as in 0330. They are precisely allowed invariant residual coefficients for matching boundaries XY with each Z-spoke.

Subtract those three actual matching boundaries to eliminate central row XY entirely. The remaining relation is in the original eleven-cut graph obtained by deleting XY; this is previously established exact (0230 §5, 0245). Therefore every original relation is a literal boundary, and H1=0 for the paw-complement graph. The proof uses only one central row; it does not require every ordinary S split to be invariant or all three leaf A obstruction classes paid independently. It resolves the exact central normalization step isolated in 0330 for genuine global relations.

For n≥16 the input normalization from 0245 applies, including its specified n16 corrected exact valuation and all n≥17,q≥2. Prior n9..15 q1 all 15 exactness already established. Thus the entire native moving grade range n≥9 closes for this graph, giving all 180 labelled paw complements. Combine with existing 260/455 all-grade exact 12-cut labels of other complement shapes to reach 440/455. The remaining 15 complement perfect matchings remain genuinely unpaid by this argument: their graph geometry has no equivalent central/leaf normalization proven. No thirteen-cut or higher universal statement follows. Readiness B and external priority unresolved.

Independent targeted exact tests: B-verify-paw-global-collision.py verifies isolated binomial minors, affine d-cap derivative property, and exact principal-part regularity implication over a formal collision, at selected and broad parameter fixtures (not a whole graph rank census). This is an analytic proof conditional only on previously established 0245 normalization/cap conclusions and prior eleven-edge exactness, with those dependencies explicit. 
