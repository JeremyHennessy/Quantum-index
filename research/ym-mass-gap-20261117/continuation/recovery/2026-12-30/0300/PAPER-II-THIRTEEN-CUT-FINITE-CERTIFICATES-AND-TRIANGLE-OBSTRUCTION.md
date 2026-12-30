# Paper II: actual thirteen-cut ranks in grades 16–31 and genuine differentiated triangle syzygy obstruction
2026-12-30 03:00 UTC. Track B, new after historical recovery. Preserve older exact n=9..15 all-fifteen results and recovered all455 twelve-cut theorem n≥9 as documented internal evidence. No redo ≤12. Two actual 13-edge orbit types: omit adjacent 01,02 (60 labels) or disjoint 01,23 (45). Literal equal carriers V_n, q=floor(n/8), m=n−q, s=q+1. Prior universal higher matching-complex homology H2,H3 vanish in this regime; exact rank ≤ Euler upper and per cyclic symmetry component upper (higher positive homology zero, correction H1 only reduces rejected rank).

## 1. New finite literal characteristic-zero certificates, both primes
Use actual noncrossing bracket basis for six equal carriers with each selected pair consuming power m, residual labels q on its endpoints and n elsewhere. This is a basis of true invariant pair range (multiplicity-free CG, prior standard noncrossing construction). Each literal column multiplies bracket power before evaluation. Cyclic automorphism g of selected graph: adjacent (0,2,1,4,5,3) order6; disjoint (2,3,1,0,4,5) order4. Character projections using roots of unity at p=65521,32401 (both split orders); alternating selected matching trace computed by actual invariant weight counts and orientation/bracket signs. Nonzero minors over good prime and actual polynomial evaluation after cyclic projection give rank lower in characteristic zero (one representative per rational conjugate character; correct projectors verified, evaluation projection can only lower ranks). If matches theoretical Euler upper for every character, rejected rank exact. This is a rigorous finite rank squeeze not inference from floating approximate rank or failure modulo prime. Blocked BLAS uses integer representation throughout, arithmetic magnitudes ≤2*64*(p−1)²<2^53 in float64, local self-tests against exact integer naive elimination; modular operations exact. Deterministic evaluation points in affine chart only restrict full polynomial maps, so no spurious ranks invented. Root repeats separate actual prime computations using exact earlier Dec29 literal algorithm with new selected graph lists; full JSON/log receipts.

| n | adjacent rank | disjoint rank |
|---:|---:|---:|
|16|1341|1337|
|17|1458|1454|
|18|1575|1571|
|19|1692|1688|
|20|1809|1805|
|21|1926|1922|
|22|2043|2039|
|23|2160|2156|
|24|3664|3654|
|25|3872|3862|
|26|4080|4070|
|27|4288|4278|
|28|4496|4486|
|29|4704|4694|
|30|4912|4902|
|31|5120|5110|

Both orbit types all grades 16..31 (q2,3), 105×16=1,680 labeled graph-grade consequences by permutation, no claim of independently running 1,680 matrices. Counts (1,13,33,9) and (1,13,34,10) respectively. Exact survivor D0−rank; previous n9–15 all-fifteen exactness implies these smaller subsets through canonical higher-link coordinate quotient. No q≥4 extrapolation. n8 known full15 defects separate. Next use resulting finite margin to seek general proof, not simply test higher n without structural reduction.

## 2. Adjacent-omission obstruction in the actual differentiated carrier
Take centers X,Y,Z with XY,YZ missing (central XZ present), all nine spokes, all three leaf edges ab,ad,bd. Applying three-root detector in each center kills every spoke. Output has leaf degrees N=n+3s and center degrees C=n−3s, so the remaining three powered leaf-row polynomials live in actual invariant multidegree (N,N,N,C,C,C). Unlike two-leaf UFD argument in 12-cut proof, pairwise coprimality and N<2m do **not** force all three terms individually zero.

Construct genuine nonzero relation in that natural differentiated carrier. Introduce auxiliary c and three distinct linear complementary products
 L1=[ab][cd], L2=−[ad][cb], L3=[bd][ca],
with L1+L2+L3=0 by Plücker (equivalent standard sign [ab][cd]−[ac][bd]+[ad][bc]=0). L1,L2 algebraically independent (fix auxiliary c,d at independent frame and vary a,b; e.g. c=e0,d=e1, L1=[ab], L2=a1 b0, first product a0 b1 variable independently). At k=floor(3m/2)<2m, binary sum map ⊕3 Sym^(k−m) C²→Sym^k with multiplication by L_i^m has nontrivial kernel: source dimension 3(k−m+1)>k+1. In fact distinct-power apolarity yields rank min(k+1,3(k−m+1)). The nonzero relation lifts under independent L1,L2 substitution; each factor polynomial literal degree k in all three leaves and auxiliary c, row divisible by own leaf bracket power. Polarize c into X,Y,Z with balanced k_i summing k, each term retains leaf factor; nonzero under diagonal specialization (multinomial scalar), since characteristic zero.

For q≥2 k≤N and balanced ceil(k/3)≤C (verify n=8q+h margins directly, equality cases included). Residual degrees leaf N−k each and three center C−k_i nonnegative, total 6n−4k even. Max≤sum others: leaves equal triple; center residues differ ≤1, so largest≥2 bounded by two other centers, special max1 total parity ensures partner. Hence a loopless pairing of degree stubs gives nonzero invariant bracket monomial of residual degrees; multiply each polarized term by same monomial. We obtain nontrivial three-term syzygy in the **actual correct invariant output carrier** (not an arbitrary unbounded polynomial ring). It does not prove it lies in simultaneous derivative image of prior literal inputs or produce actual original H1. It falsifies blindly extending componentwise coprimality cancellation.

Refine which leaf isotypes can carry obstruction: in V_N^⊗3 highest-weight state after dehomogenizing all first coordinates has homogeneous degree d in binary differences u=z_b−z_a,v=z_d−z_a (common translation invariance), total highest weight J=3N−2d. The uncapped sum of u^m,v^m,(v−u)^m times Sym^(d−m) rank min(d+1,3(d−m+1)) for d≥m via binary apolarity (annihilator intersections distinct root powers); actual individual cap subspaces inject into this sum. Thus relation per highest weight dimension ≤max(0,2d−3m+2), zero when d<floor(3m/2); at d<m no terms. The obstruction confined to J≤3N−2floor(3m/2). Higher leaf-spin sectors retain two-leaf-style independence. No claim all lower-spin syzygies arise from actual detector; new sought proof is their exclusion by true T-image constraints.

## 3. Disjoint-omission continuation interface
For missing01,23, choose centers X,Y,Z=(0,4,1), leaves a,b,d=(5,2,3). Exactly two central XY,YZ, two leaf ab,ad and all nine spokes. Relative to prior 12-cut matching complement proof an extra Y–a spoke changes central normalization. Post-normalization two leaf rows still individually zero by shared-a actual degree q+3s=4q+3<m. Isolated central detector at leaf collisions analogous three-root maps in prior 12-cut paw proof; must recheck before using. Outstanding genuinely new pre-normalization step: actual T_Z U,T_X V membership in ([ab]^m,[ad]^m), then paired cohomological normalization with shared-a degree n+3s, dual carrier L=n−5s and 6s derivatives; provisional leading anchor form [XY]^(n−j−6s)([bw][dw])^(2s)(w·∂A)^(2s). Leading injectivity margin n−5s+1>2q holds q+h>4, but a larger W=3j+8s−n (prior 12 cutoff smaller by2s) invalidates transplanting the old narrow corner estimate. Treat this as a precise candidate next target not proved normalization. Need new actual cross-divisor and Racah bound with full degree constraints; generic reduced detector at all-collinear leaf prime already known killed >half domain. No general 13-cut closure, full15 or physical mass-gap implication.
