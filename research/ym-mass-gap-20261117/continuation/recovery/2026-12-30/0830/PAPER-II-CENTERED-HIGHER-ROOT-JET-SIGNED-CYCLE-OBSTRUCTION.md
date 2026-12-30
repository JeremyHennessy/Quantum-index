# Paper II actual higher-root-jet sign obstruction survives natural affine centering
2026-12-30 08:30 UTC. Internal Track B actual paired derivative obstruction, exact all-degree proof and independent BigInt Fischer replay. Previous coherent 19591/8640 q³ rank unchanged; no full detector kernel or rank improvement claimed.

## 1. Actual higher jet layer, not cross-m shuffle
Use the two fused pair carriers X,Z of identical degree A, D=[XZ]=X0Z1−X1Z0; spin j≤A with magnetic m. Fix unnormalized highest-lowering basis
 H(A,j,m)=(X1∂X0+Z1∂Z0)^(j−m) D^(A−j) X0^j Z0^j.
Fischer pairing weights monomial exponents factorials; different coupled spins/weights orthogonal. Actual directional paired operator near collision a=w,b=w+εd, in w=(1,0),d=(0,1) frame, after determinant multiplication and two fixed paired factors is
 D0^r D1^r (D0+ε Dmid+ε²D1)^r,
 D0=∂X0∂Z0, D1=∂X1∂Z1, Dmid=∂X0∂Z1+∂X1∂Z0.
All commute. A=n−2r (and subsequent lowering degrees), n=8q+h,r=q+1, actual admissible large A. The 08:00 pair TN gauge made D0,D1 up j→j+1 negative raw and down j→j−1 positive raw, changed by phase (−1)^floor((A−j)/2). Dmid up raw positive: D1 rank1 highest component has negative up sign; its commutator lowering is −Dmid, and maximum-spin CG signs positive in this lowering convention. Dmid down raw positive: its Fischer adjoint multiplies by X0Z1+X1Z0, carrying H(A−1,j−1,j−1) to positive multiple of one lowering of H(A,j,j); the zero-weight coupling j→j−1 has fixed phase for all internal m and nonzero modulus. Thus same D0,D1 gauge makes mid up negative/down positive.

Conserved m−jet sector: two input nodes (j,m,u),(j,m+1,u+1), two outputs (j+1,m,u+1),(j−1,m,u+1). First column via ε Dmid, second via D0. For j=2,m=0 (A≥4) all four entries nonzero; raw signs [[+,−],[+,+]], product negative. Row/column phase signs cannot change product. Exact root Fischer at A4 rows k3,k1: [[10368,−1728],[2688,672]]. It is a single actual derivative layer four-cycle, stronger than the prior multi-magnetic reshuffle issue. This does not assert every pair of nodes is in the reachable original source simultaneously.

## 2. Centered even coordinate does not repair sign positivity
Natural affine shear a=w−ε d/2, b=w+ε d/2 preserves bracket root [ab]=ε[w d] and order of collision. Paired factor for two moving root directions becomes (η=ε²/4)
 Q=(∂X0²−η∂X1²)(∂Z0²−η∂Z1²)
   =D0² −η C +η² D1²,
 C=∂X0²∂Z1²+∂X1²∂Z0².
Actual repeated Q after D1^r; degrees A≥n−3r+2 throughout (q≥16 in current asymptotic proof). Consider first input H(A,2,−2) at η^u, second H(A,2,0) at η^(u+1), output H(A−2,k,−2) at η^(u+1), k=2,4. First column via −C and second D0². All A≥6 admissible.

Second column: by 08:00 raw signs in D0 (up negative, down positive), j2→k2 via two paths each one up and one down ⇒ negative terms with no cancellation (at least one feasible), and j2→k4 via two up ⇒ positive nonzero.

First column k2: H(A,2,−2)=24 D^(A−2) X1²Z1², H(A−2,2,−2)=24 D^(A−4) X1²Z1². If a'=X0Z1,b'=X1Z0, Fischer adjoint C*=a'^2+b'^2. Expansions of D^(A−2) and (a'^2+b'^2)D^(A−4) have exactly the same alternating monomial signs (even shift in b' exponent) and at least one common nonzero monomial. All factorial weights positive. Hence raw −C overlap STRICT negative.

First column k4: write C=(R+2S)/3 with R=C+4D0D1, S=C−2D0D1=(∂X0∂Z1−∂X1∂Z0)^2 scalar under diagonal SU2. S cannot change j. R is weight0 rank2 tensor component: two commutators of lowering X1∂X0+Z1∂Z0 with D1² give exactly 2R (minus in first, plus in second). From D1² j2→k4 maximal spin, two negative raw upward steps give positive reduced sign; maximum-spin CG coefficients all positive in this convention, including weight0 from the twice lowered highest tensor. Nonzero for j2,m−2→k4,m−2. Therefore −C overlap STRICT negative. Thus the actual centered layer has sign matrix **[[−,−],[−,+]]**, negative four-cycle product for EVERY A≥6. At A6 exact Fischer matrix [[−95551488,−3981312],[−477757440,119439360]]. Root exact BigInt replay A4..128 of ordinary and A6..128 of centered layers (125+123 full matrices), no floating point.

This rules out extending the two-root nonnegative-entry/TN gauge mechanically to higher root jets by affine centering. It is not a proof of rank cancellation: here the two determinant terms actually reinforce because their signs differ. A different sign-regular/determinantal or image-specific cancellation proof might work. The already certified rank lower19591/8640 q³+O(q²), complementary upper19289/8640 (not actual kernel), 455 twelve-cut and prior exact cases are unchanged. New decisive mechanism required: study complete signed jet image/actual lower-leaf coupling rather than optimize another TN cap. No novelty/priority or manuscript readiness claim.
