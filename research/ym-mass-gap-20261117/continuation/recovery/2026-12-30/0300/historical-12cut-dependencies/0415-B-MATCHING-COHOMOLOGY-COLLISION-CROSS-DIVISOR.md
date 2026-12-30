# Track B — genuine matching cohomology cross-divisor compatibility on synchronized b,d collision; refined filtration bound

2026-12-29 04:15. Prior 0400 matching global cohomology equation and reflection-isotype bound apply at high margin n≥7q+6 (lower native moving grades still unpaid), q=floor(n/8), r=q+1, E=n−3r,L=n−4r,s=2q+1. Preserve all 440/455 all-grade closed twelve-cut graphs; remaining matching 15 labels. New result is stronger actual *necessary* image compatibility arising from the second leaf collision and both paired-central restrictions. It excludes maximal [bd]-valuation even with high anchor spin, and improves actual compatible cohomology kernel upper bound. Neither whole H1 nor its exactness follows from this projected bound.

## 1. Actual synchronized b,d-leading equation

Use 0400 equation Fhat_XY h_U + Fhat_YZ h_V=0, with h_U in actual invariant module of weights (q,q,E,E,s,s) on (X,Y,Z,A,b,d), A dual a slot after Serre/apolar; h_V with X,Z interchanged. Fhat_XY multiplies [XY]^m and applies to X mixed invariant A/X r-contractions plus ordinary b,d directional r derivatives each, to Y ordinary b,d r each. Symmetric definition for Fhat_YZ.

By 0400 §6, any nonzero compatible pair has equal exact [bd] valuation t, 0≤t≤s. Divide both classes by [bd]^t, specialize b=d=u (generic proportional leaf; choose homogeneous common representative; harmless unit factors or scale absorbed by homogeneity). Polynomial restriction to b=d detects exact order: irreducible [bd] ideal is the locus of proportional binary spinors, and homogeneous coefficients vanish identically there iff divisible by [bd]. Both reduced classes U',V' are nonzero and satisfy the actual restricted equation. Their u degrees are 2(s−t). X,Y,Z,A degrees unchanged. Maximal fused anchor spins j,k of U',V' can be lower than original classes. Under reflection X↔Z eigenpair, j=k also after dividing and reducing, since reflection commutes with leaf exchange and restriction.

At b=d=u the central map Fhat_XY on polarized anchor spin j' is precisely, up to nonzero common numerical factors and consistent signs,

   (∂_A ∧ ∂_X)^r (u·∂_X)^(2r) (u·∂_Y)^(2r) ([XY]^(n−j') H_j'),

where H_j' degree j' in each of X,Y (canonical symmetric polarization of fused w-degree 2j'). All operators commute with each other and do not differentiate u. Fhat_YZ symmetric.

## 2. New forced cross-divisor

Apply Y derivatives FIRST to each spin j' carrier. In any nonzero term at most j' of 2r Y derivatives hit the residual H_j', since Y degree j'. All other ≥2r−j' derivatives hit [XY] factors, and each such derivative along u contributes [Xu] up to sign; second derivative on one bracket in Y is zero. Thus output is divisible [uX]^(2r−j'). Next ordinary X derivatives along u preserve this entire factor exactly (u·∂_X [uX]=0); finally r mixed A/X differentiations can lower the factor multiplicity by at MOST r. Therefore each spin j'≤j output has factor [uX]^(r−j') and the complete reduced Fhat_XY U' is divisible

    [uX]^(r−j).

Similarly reduced Fhat_YZ V' is divisible [uZ]^(r−k). This is an exact divisibility in the polynomial ring, not a statement about leading norm or generic rank. In the coupled equation the common image therefore has BOTH factors. By 0400 leading-valuation proof after reduction, exact [XY] valuation is n−j−5r and exact [YZ] valuation is n−k−5r, with their leading specialization nonzero.

Divide common image by [XY]^(n−j−5r), specialize X=Y=w. Independent determinants [uZ],[YZ] are coprime to [XY] before specialization. After specialization the leading coefficient is nonzero scalar

    [uw]^(4r) (w·∂_A)^r U'_j(w,Z,A,u),

and it is divisible by both [wZ]^(n−k−5r) and [uZ]^(r−k). The factors [wZ],[uZ],[uw] are pairwise nonassociate irreducible distinct determinants in the actual polynomial ring; so the literal derivative factor itself must satisfy

    (w·∂_A)^r U'_j
       ∈ [wZ]^(n−k−5r) [uZ]^(r−k) · polynomial ring.

The mirror condition for V'_k likewise. The derivative is nonzero and injective on leading fused residual by prior E−r+1>2j argument. This proves an actual new cross-divisor [uZ]^(r−k) that was absent in 0400. Comparing u degrees gives necessary 2(s−t)≥r−k and mirror ≥r−j. In particular t=s cannot occur for any nonzero actual compatible pair, since r−k,r−j≥1. This rules out a genuine extreme collision subfamily, not merely limits of a count.

## 3. Exact refined filtered upper for compatible pairs (not H1)

Use reflection eigenpair so k=j. Put
  W=3j+6r−n,
  Z'=2j+r,
  U'=2s−2t−r+j.
Strip both forced powers in §2. The actual invariant residual has degrees (W,Z',L,U') in (w,Z,A,u), nonzero. Its w degree W results from old [wZ] power, Z degree E−(n−j−5r)−(r−j)=2j+r, u degree 2(s−t)−(r−j). In particular in addition to W,U'≥0, the triangle highest-weight necessary condition L≤W+Z'+U' gives

   t ≤ 3j+5r−n+s = 3j−q+6−d   where n=8q+d.

This is stronger near the minimum permitted anchors, and quantifies exact prohibited collision valuations.

Filter the actual compatible cohomology-pair space C^± first by divisibility [bd]^t. Successive quotient injects into simultaneous reduced polynomial classes over b=d=u. Then on each quotient filter by maximum anchor j in the reduced first component; second has same max under reflection. Highest fused spin U'_j injects on that successive quotient because first component determines second and lower anchor filtration kernel is precisely zero top component. Taking its directional derivative and dividing both forced powers gives an actual linear injective map into Inv(V_W⊗V_Z'⊗V_L⊗V_U'). Thus define R_(j,t)' equal to this invariant dimension, zero for negative degrees, and M_(j,t)' equal to raw reduced anchor dimension 2min(j,s−t)+1: pair high Z,A integer spin varying 0..E and compare fused w spin j and fused u spin s−t. At high margin E≥j+s−t, so the complete triangle interval contributes that many. Consequently

    dim C^± ≤ Σ_(t=0)^s Σ_(j=0)^q min(M'_(j,t), R'_(j,t)).

This is an upper bound on projected compatible cohomology classes. Actual original relation homology can have zero projected obstructions even with nontrivial relations; no identification of these spaces or sufficiency claim.

Leaf interchange b↔d commutes with central reflection and preserves equation. Under ordinary polynomial swap, nonzero leading reduction at valuation t has swap sign (−1)^t because [bd]^t changes sign while numerator evaluation b=d is fixed. Any fixed extra sign from geometric Koszul orientation only exchanges the two leaf parity names, not the argument. Thus in a simultaneous reflection/leaf-swap isotype sum only over one parity of t.

## 4. Exact asymptotic improvement

For native n=8q+d (d fixed 0..7 at high q), scale x=j/q, y=t/q. W/q=3x−2+O(1/q), Z'/q=2x+1+O(1/q), L/q=4+O(1/q), U'/q=3+x−2y+O(1/q). For x≥2/3 and U'≥0 (up to bounded endpoints), the pair w,Z spins divided by q lie in [(3−x)/2,(5x−1)/2] with spacing 1/q; A,u pair interval [(1−x)/2+y,(7+x)/2−y], same parity lattice. Upper second endpoint ≥2 because y≤(3+x)/2, first upper≤2. Lower intersection changes at y=1. Therefore R'_(j,t)/q has leading density
   3x−2,                         0≤y≤1,
   3x−1−y,                       1≤y≤3x−1,
   0,                            otherwise,
with x∈[2/3,1]. Errors uniform O(1/q) in normalized counts except cutoff endpoints absorbed into O(1/q) by interval overlap continuity. The raw M'/q leading 2min(x,2−y) is no smaller on this positive region. The exact normalized bound therefore gives

    limsup q^-3 dim C^± ≤ ∫_(2/3)^1 [(3x−2)+ (3x−2)^2/2] dx = 2/9.

This improves the 0400 13/54 bound strictly. For simultaneous leaf-swap and central-reflection isotype, half-grid Riemann sum gives ≤1/9 q³. Combined compatible pair space projects injectively to M_U and total leading bound ≤4/9 q³ vs unprojected (5/3)q³, ratio ≤4/15 (previous 13/45). These are compatible-cohomology upper ratios, not survival fraction of singlet states or H1. Higher surviving classes and lower finite triple-detector grades remain unpaid.

## 5. Verification and next actual work

B-verify-matching-cross-divisor.py independently checks actual directional derivative factor [uX]^(r−j) in fixed u frame via exact monomial combinatorics, the exact CG residual bound vs interval intersection, triangle restrictions and asymptotic finite sums. No original graph full rank census. New proof's mechanism is to retain the b,d collision leading term and apply Y derivatives before X and A; next try higher coefficient jets at b,d collision to force larger cross-divisor powers or simultaneous X=Y/Y=Z restrictions, rather than repeating a dimension-only argument. No matching closure, manuscript originality/readiness promotion, or mass gap implication.

## 6. Sharper actual image constraint: missing low dual-a/anchor spin and Racah separation

The derivative image also excludes entire actual low pair-spin channels; this was not counted above. In reflection j=k write a0=r−j, d0=n−j−5r, P=2j+r, G=(w·∂_A)^r U'_j. Transfer from A degree E,w degree 2j to A degree L,w degree P commutes with simultaneous SU2 on the pair. Therefore pair total spin of G is at least (E−2j)/2, the minimum source pair spin. In output, with L,P fixed, all pair spins below this threshold are absent. This is a genuine linear projector restriction; not merely degree divisibility.

By §2 G is divisible [uZ]^a0 [wZ]^d0. Strip [uZ]^a0 first: it acts on disjoint slots from Aw, so commutes with Aw spin projectors, and multiplication is injective. Consequently G1=G/[uZ]^a0 lies in ambient four-spin invariant space
    M=Inv(V_L^A,V_P^w,V_(E−a0)^Z,V_(2(s−t)−a0)^u)
with ALL Aw spins below (E−2j)/2 still absent. If degrees invalid, no image. On M, [wZ]^d0 divisibility is the initial (lowest) wZ-spin subspace S: actual pair decomposition V_P⊗V_(E−a0) has one irrep per spin, bracket power truncates from above. Its dimension equals R'_(j,t) of §3 (divide exact bracket power). The new constraint is projection of S onto missing low Aw spin space H_low vanishes. Let B_(j,t) be dimension of H_low, counted by integers or half-integers in the intersection of Aw and Zu pair-spin ranges, below (E−2j)/2.

**Exact rank of this projection is min(R',B).** General unequal four-spin invariant recoupling proof: choose wZ-spin orthogonal basis, one vector per allowed spin ℓ in consecutive unit steps. Its exact valuation at [wZ] is d_ℓ=(P+E−a0)/2−ℓ; stripping and specializing w=Z=v gives nonzero fused three-spin invariant of weights 2ℓ,L,2(s−t)−a0, unique proportional to [vA]^α[v u]^β[Au]^γ where γ=(L+2(s−t)−a0−2ℓ)/2. The Aw pair operator K=[Aw](∂_A∧∂_w) reduces wZ valuation at most one and is selfadjoint in standard factorial/Fischer compact SU2 pairing (up to scalar sign convention); hence tridiagonal on orthogonal wZ basis. Its leading forward entry is nonzero for every ℓ below maximum allowed spin: one w derivative hits [wZ]^d_ℓ, A derivative along v of fused residual hits [Au]^γ nontrivially, and [vA] factor outside remains nonzero. Both d_ℓ and γ positive precisely below the upper allowed endpoint. Terms differentiating residual in w preserve previous valuation and cannot cancel. Thus irreducible tridiagonal with distinct Aw eigenvalues (affine quadratic Casimir), so lowest wZ basis vector is cyclic and has nonzero coefficient at every Aw spin. Initial R' wZ-spin span is its degree<R' polynomial Krylov space in K. Projection onto any B distinct Aw eigenvalues has exact rank min(B,R') by Vandermonde of degree-truncated polynomials with these nonzero coefficients. This proves the assertion even for asymmetric four spins or negative/empty intervals (zero case trivial).

Accordingly the filtered quotient injects to S∩H_low^⊥ with EXACT dimension max(0,R'−B), so the necessary upper bound from §3 improves replacing R' by max(0,R'−B). This continues to be a bound on actual cohomological compatibility pairs; the directional derivative image could be more restrictive.

## 7. Sharper asymptotic coefficient and further genuine prohibited anchors

For x=j/q,y=t/q in the prior positive region 2/3≤x≤1, 0≤y≤3x−1, the ambient weights of M divided by q tend to A=4,w=2x+1,Z=4+x,u=3+x−2y. Aw pair lower spin bound (3−2x)/2, Zu lower (1+2y)/2, so common lower is max(3/2−x,1/2+y). Upper bounds are both ≥ (5−2x)/2 throughout this region (check upper Aw=(5+2x)/2, Zu=(7+2x−2y)/2≥(9−4x)/2). Missing threshold (E−2j)/(2q) tends to (5−2x)/2. Hence B/q leading density is 1 for y≤1−x, max(0,2−x−y) thereafter. Subtract from §4 R' density and take positive part. New positive region is x≥3/4, with
  y∈[4−4x,1]:            density 4x+y−4,
  y∈[1,2−x]:            density 4x−3,
  y∈[2−x,3x−1]:        density 3x−1−y,
and zero elsewhere. Empty boundaries give zero. Integrating in y gives (4x−3)(3x−2), then in x=[3/4,1] gives 3/32. Uniform error O(1/q) in normalized interval counts and finite endpoint shifts follow as before. Thus sharpened

    limsup q^-3 dim C^± ≤ 3/32,

and fixed both reflection/leaf-swap isotypes ≤3/64. Total projection compatible class bound ≤3/16 q³ vs leading (5/3)q³ unprojected M_U (ratio ≤9/80). In particular all leading spin/valuation sectors whose exact count R'≤B are impossible, strengthening old x≥2/3 to necessary x≥3/4 asymptotically for any nonzero leading sectors. This is a genuine representation-theoretic image intersection, not merely reparameterized counting. No matching complement closure or actual H1 dimension inference.

Unequal weights and parity clarification for §6: allowed doubled wZ spin indices are the intersection of [|P−(E−a0)|,P+E−a0] and [|L−(2(s−t)−a0)|,L+2(s−t)−a0], taking their common parity and step 2; if parities differ or intervals empty, the invariant space is zero. Thus d_ℓ and γ are nonnegative INTEGERS even for half-integer ℓ. At every allowed spin below the upper endpoint both d_ℓ,γ≥1. In orientation [wZ]=w0 Z1−w1 Z0 the mixed derivative ∂A0∂w1−∂A1∂w0 striking the determinant gives −(Z0∂A0+Z1∂A1) on the residual. Specializing w=Z=v, it differentiates [Au]^γ to γ[v u][Au]^(γ−1), while derivative of [vA] is zero; this is explicitly nonzero. Overall constants, [Aw] multiplier and other residual bracket factors specialize nonzero over the fraction field. Distinct Aw eigenvalues of K follow from its action on the pair with determinant valuation h: [Aw](∂A∧∂w) has magnitude h(P+L−h+1) up to a single fixed sign (commutator and harmonic top slot), strictly increasing for integer h≤min(P,L), hence distinct. Orthogonal pair-spin flag validation uses compact SU2 and true factorial inner product, not a monomial-basis symmetry assumption. The exact asymmetric Racah factorial-sum fixture B-verify-matching-low-Aw-racah.py independently checks low-projection rank and finite moving sums.
