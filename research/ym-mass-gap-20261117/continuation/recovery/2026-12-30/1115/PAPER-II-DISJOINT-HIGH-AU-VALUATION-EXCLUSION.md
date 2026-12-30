# Paper II disjoint thirteen-cut high-Au valuation exclusion and elimination of the high-t cubic contribution
2026-12-30 11:15 UTC. Independent Track B and root exact replay. New leading valuation argument on actual common operator, rather than another Racah interval-only strengthening. All high-t reduced compatible classes excluded for h6/h7; other residues only bounded top-anchor exceptions, so high-t cubic contribution vanishes. Low-t highest-central-spin branch remains.

## 1. Actual precursor, highest central component and minimal spectator valuation
Use 11:00 and 10:45 exact reduced disjoint precursor G_X,G_Z, common Y operator K_Y=[∂Y∂A]^r(u·∂Y)^(2r). Reflection X↔Z with sign, actual coupled K_Y(G_X+G_Z)=0. n=8q+h,r=q+1,E=n−3r,L=n−5r,s=2q+1,b0=E−r,c=2(s−t)+2r, q≥11 and t≤s; g_U has reduced max XY anchor j≤q. G_X has [XY]^{E−j} divisor, low XY fused spin flag P∈[3r,3r+2j]. Its maximal central XYZ total Λ equals minimal spectator Au determinant valuation k=(b0+c−Λ)/2, because Au pair spin multiplicity-free. Dividing [Au]^k and specializing A=u injects that highest fused Au channel (lower Λ components have strictly higher valuations). Projection onto XZ fused spin J and reflection parity commutes with Au factor and specialization because acts on X,Z only. Thus any nonzero selected-parity row at maximal Λ has nonzero specialized coefficient.

Assume [Au]^r divides G_X, i.e. minimal k≥r. We show contradiction for every t≥max(0,6−h) in the actual local-lift range. Then Λ≤b0+c−2r=n−2t−2<n.

## 2. Leading action of common K_Y in Au valuation
Write G=[Au]^k H, after any selected XZ spin J projection, with H(A=u) nonzero if that row is nonzero at highest Λ. Since u·∂Y does not differentiate Au, the leading [Au]^{k−r} coefficient of K_Y G is exactly
 **(−1)^r (k)↓r (u·∂Y)^{3r} H(A=u)**.
Each of the r mixed A derivatives can lower Au valuation by at most one; only all r A-hits on determinant factors achieve this order, producing −u·∂Y from contraction [∂Y∂A][Au]. No term hitting H contributes there, no reflection sign ambiguity (absorb sign into selected parity as prior). Specializing after derivative is legitimate and u is never differentiated. Residual Y degree n,u degree Λ; paired with XZ fused J. Directional transfer (u·∂Y)^{3r} preserves fused spin J and has scalar (n−k_pair)↓3r on determinant order k_pair=(n+Λ−J)/2. It is injective iff k_pair≤E=n−3r, equivalently J≥Λ−n+6r. At selected J satisfying this, common compatibility implies leading selected row of G_X vanishes.

## 3. Exact high-Λ projection of low XY flag
Suppose highest Λ≥2q+8−h. XZ admissible high J interval includes
 [Jlo,Jhi]=[max(n−Λ,Λ−n+6r), min(2E,n+Λ)]
(because Λ<n), step2 with correct parity. For Λ≤n−2t−2, t≥6−h, width≥4q+2: the four differences
 2E−(n−Λ)=n−6r+Λ≥4q+2,
 (n+Λ)−(n−Λ)=2Λ≥4q+2,
 2E−(Λ−n+6r)=3n−12r−Λ≥4q+2t+2h−10≥4q+2,
 (n+Λ)−(Λ−n+6r)=2n−6r≥4q+2.
Thus at least2q+2 allowed even doubled J rows, either selected reflection parity ≥q+1≥j+1. Lowest XY spin flag in that central Λ block has dimension≤j+1; prior exact unequal-spin Racah Jacobi endpoint-Vandermonde projection onto these high J rows is injective (no orthogonality of raw columns assumed). All selected rows vanish by §2, so whole maximal Λ component must vanish, contradiction. Therefore highest Λ≤2q+6−h (same parity), giving minimal Au valuation k≥4q+h−t−3.

## 4. Degree contradiction from independent uZ source divisor
11:00 proved actual reduced g_U and its leading h_j divisible [uZ]^a, a=L−2j≥q+h−5, by the reflected endpoint count and injectivity of directional leading [XY] coefficient under u=Z specialization. Leading G_X coefficient after strip [XY]^{E−j} is nonzero multiple [uw]^(2r)(w·∂A)^r h_j. Both [Au]^k and [uZ]^a divide that coefficient, coprime to [uw] and to each other, so after stripping [uw]^(2r) the remaining u degree2(s−t)=4q+2−2t must accommodate k+a. But
 k+a≥5q+2h−t−8 > 4q+2−2t
since q+2h+t−10>0 at q≥11. Contradiction. Therefore **every actual nonzero reduced compatible precursor at q≥11,t≥max(0,6−h) has minimal [Au] valuation k<r, equivalently highest central total Λ>n−2t−2**. This is an actual structural restriction on remaining low-t classes as well, not new interval count.

## 5. High-t closure and cubic bound
At high t≥ceil((q+7−h)/2) (implies t≥max(0,6−h) q≥11), 11:00 actual precursor divisor forces [Au]^a with a=L−2j. For h=6,7, all j≤q have a≥r; §4 contradiction eliminates every high-t reduced compatible class. For h≤5, any survivor must have a<r, i.e. 2j>2q+h−6, at most 3 bounded highest anchor positions per t. Prior leading raw dimension ≤2min(j,s−t)+1=O(q), therefore total surviving high-t contribution O(q²), with all-residue local lift at sufficiently large q (uncomputed threshold h≤5). Entire high-t q³ contribution eliminated (prior 1/240 density). Retain old low-t integral91/480=9/320+31/192:
 **total compatible-class upper ≤(91/480) q³+O(q²) per reflection isotype**, both ≤91/240 q³+O(q²).
This improves 11:00 31/160 upper, and exact elimination of whole high-t region h6/7 is the substantive structural finding, not just numerical constant. h0..5 finite bounded-anchor exceptions not declared zero. Low t<ceil((q+7−h)/2) cubic term still paid by prior upper; for admitted t≥6−h survivors now forced into highest-central-spin branch, k<r. Next attack actual leading A/u contraction when k<r (cannot pretend all r derivatives hit Au). No original H¹ dimension or full disjoint13 zero theorem. Classical Racah/Vandermonde credited, scientific originality/readiness B unresolved.

Exact root replay q11..120 all h,t:229,460 interval endpoints, 6,951,890 high-t closed anchor combinations,128,590 bounded top-anchor exceptions; exact rational remaining integral. Independent worker separate derivation same endpoint check. Finite diagnostics reinforce all-grade analytic width/degree proof, not extrapolation. Internal only, frozen manuscript unchanged.
