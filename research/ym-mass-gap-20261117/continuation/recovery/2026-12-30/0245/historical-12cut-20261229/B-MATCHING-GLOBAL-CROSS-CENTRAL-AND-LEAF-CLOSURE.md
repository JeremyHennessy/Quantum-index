# Track B — cross-central valuation kills projected matching compatibility at q≥11, and original leaf-row normalization closes H1 whenever projected classes vanish

2026-12-29 04:30. Actual matching complement K2,2,2, n=8q+δ, δ=0..7, high-margin hypothesis n≥7q+6 (prior 0230 actual triple-prime detector), m=n−q, r=q+1, E=n−3r,L=n−4r,s=2q+1. Preserve 440/455 all-grade twelve-cut labelled graphs; the 15 matching-label orbit now closed on all high-margin grades with q≥11, and any finite grades whose actual cohomological compatibility space is separately certified zero. Lower moving high-margin-excluded grades remain unpaid. This cycle proves BOTH a stronger actual compatibility vanishing and the missing two-leaf global normalization, not merely another upper dimension estimate.

## 1. Cross-central support strengthening on actual b,d collision

Use 0400 exact obstruction equation and 0415 simultaneous b,d valuation. If a compatible pair is nonzero, decompose into reflection ± eigenspaces under X↔Z; take one nonzero eigenpair. Divide exact common [bd]^t, specialize b=d=u. Both reduced classes nonzero, have same maximum anchor spin j, u-degree D=2(s−t). Their actual reduced common image under central maps is nonzero, with exact [XY] and [YZ] valuations d0=n−j−5r by 0400/0415, and [uX],[uZ] valuations at least a0=r−j. We strengthen the latter using cross-central divisibility, not separate low projection counts.

Choose frame u=e0 over generic common u coordinates. On every anchor spin j'≤j of first component, central input [XY]^(n−j') times residual, balanced degrees j' in X,Y. A determinant monomial X0^(n−j'−k)X1^k Y0^kY1^(n−j'−k) times residual X1^i,Y1^v gives input X1 exponent k+i, Y0 exponent k+j'−v. Apply Y0^(2r) and X0^(2r) ordinary derivatives and r mixed A,X differentiations. Of the latter let ℓ≤r hit X1 (the others X0), and discard zero terms. Then final X1 exponent e=k+i−ℓ, Y0 exponent f=k+j'−v−2r satisfy
    f−e = j'−v−2r−i+ℓ ≤ j−r = −a0.
This exact support inequality holds termwise, irrespective of interference, on the entire reduced Fhat_XY image. Equivalently the coefficient of X1^e (X0 power fixed by degree E) has Y0 degree ≤e−a0.

But the common image is globally divisible [YZ]^d0 because it equals signed Fhat_YZ output, and this bracket factor does not involve X. Each nonzero X1 coefficient is thus divisible [YZ]^d0. Over coefficient fraction field with generic Z (Z1≠0), homogeneous Y polynomial whose factor [YZ]^d0 is present must have Y0 degree≥d0 (dehomogenize by Y1 over field; leading coefficient of bracket in Y0 nonzero). Therefore e≥a0+d0 on every nonzero term. Frame-independent conclusion
    common image divisible [uX]^a, where a=a0+d0=n−4r−2j=L−2j.
Symmetrically [uZ]^a divides. This argument uses independent cross-central determinant factor, not just derivative power counting. For completeness ordinary Y and X derivatives before mixed also prove [uY]^(2r−j), but not needed below.

Divide by [XY]^d0, specialize X=Y=w as in 0400. The nonzero leading coefficient [uw]^(4r) D_w^r U'_j is divisible [wZ]^d0 and [uZ]^a; these are pairwise coprime with [uw]. Thus actual derivative G=D_w^r U'_j itself has both forced factors. Set
  h=q−j, P=2j+r=3q+1−2h,
  W=P−d0=3j+6r−n=q+6−δ−3h,
  U0=D−a=2q+6−δ−2h−2t.
Strip [uZ]^a first (disjoint from Aw pair), giving four-spin ambient degrees A=L, w=P, Z=E−a=P, u=U0. Further [wZ]^d0 divides. Strip it to get invariant residual degrees (L,W,W,U0). Nonzero requires L≤2W+U0, exactly
    t+4h+2δ ≤ 11.
This forces δ=6,7 entire projected compatibility zero (where high margin holds), h≤2,t≤11. No asymptotic extrapolation is needed.

## 2. Exact low-Aw projection eliminates surviving bounded corner for q≥11

As 0415 §6, G is in directional-transfer image A,w: degree E,2j→L,P, so no Aw pair-spin below (E−2j)/2. Strip [uZ]^a (disjoint, commutes with Aw projections). Ambient M has Aw and Zu pairs, each true invariant recoupling interval. Forced [wZ]^d0 imposes initial wZ-spin subspace with dimension R=dim Inv(V_L,V_W,V_W,V_U0). Missing lowest Aw spin space has dimension B. By exact genuine unequal-spin Racah separation of 0415 §6, projection from this initial wZ space onto missing Aw space has rank min(R,B). Thus if R≤B the nonzero G1 is impossible.

Assume bounded corner t+4h+2δ≤11, q≥11. All relevant weights nonnegative, L≥U0, W≤P; in pair w,Z spin upper W and A,u lower (L−U0)/2=q+δ−5+h+t≥0. Hence
    R ≤ W−(L−U0)/2+1 =12−2δ−4h−t.
(Upper A,u bounds or parity could only lower R; here same step-one lattice.) Missing Aw lower spin max((L−P)/2,(P−U0)/2)=(q+δ−5+2max(h,t))/2. Its threshold (E−2j)/2=(3q+δ−3+2h)/2 lies on the same lattice. Both upper pair bounds ≥threshold: nontrivial Zu difference is q+5−δ−3h−t≥q−6+δ+h≥0. Thus
    B=q+1+h−max(h,t)=q+1−max(0,t−h).
Then B−R≥q−11+2δ+4h+min(t,h)≥0 for q≥11. Contradiction of nonzero compatible reflection isotype; both eigenspaces zero. This proves C=0 for every q≥11 (high margin automatic there) and for δ6,7 at any admitted grade, with finite additional sectors excluded by same exact intervals. Finite admitted q≤10 are not all inferred from this estimate.

## 3. If actual projected classes vanish, both true leaf rows have ordinary cap split

Now suppose on any admitted n both actual obstruction classes h_U,h_V vanish (by above proof or independent exact compatibility certificate). By 0400 §2 and 0245 Lefschetz surjectivity through genuine matching boundaries with ab,ad respectively, normalize actual central U,V to T_Z U=0,T_X V=0. Fully differentiated original relation now gives
    [ab]^m D_A+[ad]^m D_B=0, D_A=T_X T_Y T_Z A, D_B=T_X T_Y T_Z B,
because each central term and all spokes killed. Distinct brackets irreducible coprime implies D_A divisible [ad]^m and D_B divisible [ab]^m. Each has degree in shared leaf a only q+2r=3q+2<m (the missing Y-a derivative), so D_A=D_B=0 as actual polynomials.

Prove A belongs ordinary sum of three center d-caps, where d is unused high leaf of A (edge ab divided); B symmetric with b high/unused. Set d=e∞, dehomogenize active five variables, actual affine homogeneous degree n+q, a,b caps q and centers n. Translation invariance genuine. First apply d-direction r derivatives on X,Y,Z, F=∂X^r∂Y^r∂Z^r A degree D*=n−2q−3, a,b caps q, current center homogeneous degrees n−r. Set a=0 by simultaneous translation (injective on invariant affine polynomials, b=η). Next a-direction r derivatives on X,Z ONLY become diagonal invertible factors on degree D*, as minimum n−r−(r−1)−D*=2>0. Y unchanged. Result F' still degree D*, η-degree≤q. For remaining b-direction derivatives use shifted variables z_C−η on each C. X,Z current degree N'=n−2r=D*+1; r-fold derivative kernel has powers (z_C−η)^(D*−q+1) multiplying degree≤q−1 residuals (same 0245 argument). Y current degree n−r=D*+r+1; r-fold kernel starts exponent D*+2, impossible for total degree D*. Hence product remaining kernel equals ordinary sum of just X and Z kernel-cap subspaces (diagonal operators commute in shifted variables). Since fully derivative zero, F' lies in this sum. Over center fraction field as polynomial in η of degree≤D*, it lies simultaneously in low η-degree≤q subspace and in the two distinct root power subspaces at η=z_X,z_Z (dimensions q each, low η subspace q+1 representing infinity under homogenization). Binary Hermite/apolar directness because 3q+1≤D*+1 (n≥5q+3, native) implies intersection zero, F'=0. Invert all a-direction diagonals, F=0. Consequently each ordinary affine monomial of A has at least one center degree≤q (exactly ordinary d-cap sum, no invariant gluing assumed). Identical proof B with b∞, low a,d and b↔d symmetry yields ordinary b-cap sum. This uses individual derivative zero from shared-a low degree; not valid before actual cohomological normalization.

## 4. Transfer regularity through isolated detector and remove actual central row

At any leaf-pair height-one collision prime over R=C[a,b,d coordinates], lift ordinary cap splits via determinant-one unused-high-leaf frame e.g. 0345 explicit matrix, its coordinate unit. Homogenize partitioned cap monomials to obtain regular decompositions
    A=Σ_C [Cd]^m A_C, B=Σ_C [Cb]^m B_C
with regular actual multidegree polynomials in centers (not required invariant). T_XT_Y kills X/Y terms since both include directional r derivatives along d and b (including Y). Hence T_XT_Y A literal Zd times regular and T_XT_Y B literal Zb times regular. Applying T_XT_Y to original normalized relation kills all X/Y spokes and V (T_X V=0), leaving
    F_XY U = −Σ_u [Zu]^m T_XT_Y B_Zu − [ab]^m[Zd]^m T_XT_Y A_Z − [ad]^m[Zb]^m T_XT_Y B_Z.
The RHS is regular in the genuine three Z-root spaces over each collision DVR. Unique rational root decomposition U=Σ[Zu]^m C_u from T_Z U=0 (0330) therefore yields F_XY C_u regular for all u, because operators independent Z and all denominator factors lie only in leaves.

At each collision specialize F_XY. Repeated leaf frame e0, other e1. X derivative orders (2r,r). For collision b=d, Y orders (2r,0); for collision a=b or a=d Y orders (r,r). On input total X1+Y1 exponent s0=0..2q, columns i=max(0,s0−q)..min(s0,q), length h_s=min(s0,2q−s0)+1; prederivative exponent total M=m+s0. Surviving X1 exponent k lies respectively in
    b=d: [s0+q+2,n−2r],
    a=b or a=d: [max(r,s0+1),n−2r].
Both contain at least h_s consecutive rows at native n≥16 (first exactly 0345 isolated paw interval, second weaker lower bound). Each coefficient ±binom(m,k−i) times nonzero row derivative factors. All k−i valid; use same exact falling/rising degree h_s−1 polynomial basis Vandermonde proof 0345 to get isolated injectivity at every collision residue field. Therefore F_XY has a unit maximal minor at each prime, regular inverse on its column space; C_u regular there. At every other height-one prime C_u regular from 0330 Hermite extraction. UFD implies polynomial invariant literal three-spoke residuals. Subtract corresponding true matching boundaries to eliminate XY, leaving prior exact eleven-cut graph. Hence **actual original H1=0 whenever actual projected compatibility is zero**, not merely coordinate-proxy or sheaf membership.

## 5. Scope and exact verification

This establishes matching complement actual exactness q≥11 for all eight moving residues, δ6,7 admitted grades, and any other admitted finite grades whose genuine projected compatibility separately certified zero. Other finite high-margin grades q≤10 need independent analytic/finite proof; the previously deficient lower-margin detector grades are not covered by this route. Prior q1 n9–15 all15 exact already. No all-grade 455/455 claim unless remaining finite and lower grades addressed. No 13+ or manuscript originality/readiness promotion. Exact finite checks of support, bounded corner, Racah cardinalities, and new isolated detector intervals in B-verify-matching-cross-central-leaf.py support analytic proof, not a whole graph rank census.
